import 'dotenv/config'; // charge automatiquement .env avant tout autre code
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fetch from "node-fetch";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for sending recruitment emails
  app.post("/api/send-recruitment", async (req, res) => {
    const { uid, nickname, message, playerData } = req.body;
    
    if (!uid || !nickname) {
      return res.status(400).json({ error: "UID et Pseudo sont requis" });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const recipientEmail = process.env.RECIPIENT_EMAIL || "maminirsitraka@gmail.com";

    if (!emailUser || !emailPass) {
      console.error("Email credentials missing in environment variables");
      return res.status(500).json({ error: "Le serveur n'est pas configuré pour envoyer des emails. Veuillez configurer EMAIL_USER et EMAIL_PASS dans les Secrets." });
    }

    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      });

      const mailOptions = {
        from: `"Recrutement Squad" <${emailUser}>`,
        to: recipientEmail,
        subject: `Nouvelle Candidature : ${nickname} (UID: ${uid})`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; background-color: #f4f4f4;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #333; border-bottom: 2px solid #eee; padding-bottom: 10px;">Nouvelle Candidature</h2>
              
              <div style="margin-top: 20px;">
                <p><strong>Pseudo :</strong> ${nickname}</p>
                <p><strong>UID :</strong> ${uid}</p>
                ${playerData?.AccountInfo ? `
                  <p><strong>Niveau :</strong> ${playerData.AccountInfo.AccountLevel || 'N/A'}</p>
                  <p><strong>Région :</strong> ${playerData.AccountInfo.AccountRegion || 'N/A'}</p>
                ` : ''}
                ${playerData?.GuildInfo ? `
                  <p><strong>Guilde Actuelle :</strong> ${playerData.GuildInfo.GuildName || 'Aucune'}</p>
                ` : ''}
              </div>



              <div style="margin-top: 30px; font-size: 12px; color: #999; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
                Ceci est un message automatique envoyé depuis votre site de guilde.
              </div>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      res.json({ success: true });
    } catch (error) {
      console.error("Email Sending Error:", error);
      res.status(500).json({ error: "Impossible d'envoyer l'email. Vérifiez vos identifiants SMTP." });
    }
  });

  // API Route for UID Lookup (Free Fire)
  app.get("/api/lookup-uid", async (req, res) => {
    const { uid } = req.query;
    if (!uid) {
      return res.status(400).json({ error: "UID is required" });
    }

    console.log(`Attempting lookup for UID: ${uid}`);

    try {
      // List of potential APIs for Free Fire UID lookup
      const endpoints = [
        // `https://freefireapi.com.br/api/freefire/id/${uid}`,
        // `https://ff-api-freefire.vercel.app/api/info?id=${uid}`,
        // `https://freefire-api-sigma.vercel.app/api/info?id=${uid}`,
        `https://ff-api-info.vercel.app/get?uid=${uid}`
      ];

      let nickname = null;
      let playerData = null;
      let lastError = null;

      for (const url of endpoints) {
        try {
          console.log(`Trying endpoint: ${url}`);
          const response = await fetch(url, { 
            timeout: 8000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            console.log(`Response from ${url}:`, JSON.stringify(data).slice(0, 100));
            
            // Extract nickname based on common API response structures
            // Handle nested structures like AccountInfo.AccountName or basicInfo.nickname
            nickname = data.nickname || 
                       data.AccountName ||
                       data.AccountInfo?.AccountName ||
                       data.basicInfo?.nickname ||
                       data.info?.nickname || 
                       data.player_name ||
                       data.name ||
                       (data.AccountInfo && data.AccountInfo.AccountName);
            
            // If still not found, try a recursive search for common keys
            if (!nickname) {
              const findKey = (obj: any, key: string): any => {
                if (obj && typeof obj === 'object') {
                  if (obj[key]) return obj[key];
                  for (const k in obj) {
                    const found = findKey(obj[k], key);
                    if (found) return found;
                  }
                }
                return null;
              };
              nickname = findKey(data, 'AccountName') || findKey(data, 'nickname') || findKey(data, 'player_name');
            }
            
            if (nickname) {
              console.log(`Found nickname: ${nickname}`);
              playerData = data;
              break;
            }
          } else {
            console.log(`Endpoint ${url} returned status: ${response.status}`);
          }
        } catch (e) {
          console.error(`Failed to fetch from ${url}:`, e.message);
          lastError = e.message;
        }
      }

      if (nickname) {
        return res.json({ nickname, data: playerData });
      } else {
        return res.status(404).json({ 
          error: "Joueur non trouvé ou APIs temporairement indisponibles.",
          details: lastError
        });
      }
    } catch (error) {
      console.error("UID Lookup Critical Error:", error);
      res.status(500).json({ error: "Erreur interne du serveur lors de la recherche." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
