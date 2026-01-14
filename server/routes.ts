import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 5;

function rateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return next();
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return res.status(429).json({
      error: "Trop de requêtes. Veuillez réessayer dans quelques instants.",
      retryAfter: Math.ceil((record.resetTime - now) / 1000),
    });
  }

  record.count++;
  next();
}

setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitStore.entries()) {
    if (now > record.resetTime) {
      rateLimitStore.delete(ip);
    }
  }
}, 60 * 1000);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/contact", rateLimit, async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      
      console.log(`[Contact] New message from ${validatedData.email}: ${validatedData.subject}`);
      
      res.status(201).json({
        success: true,
        message: "Votre message a été envoyé avec succès.",
        id: message.id,
      });
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({
          error: "Données invalides",
          details: validationError.message,
        });
      }
      
      console.error("[Contact] Error:", error);
      res.status(500).json({
        error: "Une erreur est survenue. Veuillez réessayer.",
      });
    }
  });

  app.get("/api/articles", async (req, res) => {
    try {
      const articles = await storage.getArticles();
      res.json(articles);
    } catch (error) {
      console.error("[Articles] Error:", error);
      res.status(500).json({ error: "Erreur lors de la récupération des articles." });
    }
  });

  app.get("/api/articles/:slug", async (req, res) => {
    try {
      const article = await storage.getArticleBySlug(req.params.slug);
      if (!article) {
        return res.status(404).json({ error: "Article non trouvé." });
      }
      res.json(article);
    } catch (error) {
      console.error("[Articles] Error:", error);
      res.status(500).json({ error: "Erreur lors de la récupération de l'article." });
    }
  });

  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = "https://dgm.cd";
    const pages = [
      { url: "/", priority: "1.0", changefreq: "weekly" },
      { url: "/a-propos", priority: "0.8", changefreq: "monthly" },
      { url: "/presentation", priority: "0.8", changefreq: "monthly" },
      { url: "/devise", priority: "0.7", changefreq: "yearly" },
      { url: "/services", priority: "0.9", changefreq: "monthly" },
      { url: "/actualites", priority: "0.8", changefreq: "weekly" },
      { url: "/contact", priority: "0.9", changefreq: "monthly" },
      { url: "/formulaire", priority: "0.8", changefreq: "monthly" },
      { url: "/mentions-legales", priority: "0.3", changefreq: "yearly" },
      { url: "/politique-de-confidentialite", priority: "0.3", changefreq: "yearly" },
      { url: "/accessibilite", priority: "0.3", changefreq: "yearly" },
      { url: "/plan-du-site", priority: "0.5", changefreq: "monthly" },
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(sitemap);
  });

  app.get("/robots.txt", (req, res) => {
    const robots = `User-agent: *
Allow: /

Sitemap: https://dgm.cd/sitemap.xml

# Disallow admin or sensitive areas (if any)
Disallow: /api/
`;
    res.header("Content-Type", "text/plain");
    res.send(robots);
  });

  return httpServer;
}
