// Interactive Companion Terminal Logic for Salman Toha's Hub
document.addEventListener('DOMContentLoaded', () => {
  const shellInput = document.getElementById('shell-input');
  const shellOutput = document.getElementById('shell-output');

  if (!shellInput || !shellOutput) return;

  const commands = {
    help: `Available Commands:
  • about     - View Salman's bio, NRAT Labs & engineering focus
  • skills    - List full-stack, Rust, DevOps, AI & IoT arsenal
  • projects  - Highlight flagship open-source & client platforms
  • stats     - View GitHub analytics & portfolio links
  • contact   - Get direct email, portfolio & social profiles
  • clear     - Clear the terminal screen`,

    about: `[SALMAN TOHA - FULL STACK & DEVOPS ENGINEER · CO-FOUNDER @ NRAT LABS]
Based in Dhaka, Bangladesh (UTC+6), working remote-first worldwide.
• Co-Founder at NRAT Labs (2026–Present): Shipping production web apps, storefronts, Docker infrastructure, and n8n/MCP automation.
• Former Executive Frontend at Pixelora Studio (Apr–Dec 2026): Led custom frontend development with React, Next.js, TypeScript, GSAP & Headless CMS.
• Systems & HomeLab: Building native Rust apps (Glyph, Rustcord) and operating Proxmox/Docker/Cloudflare self-hosted infrastructure.
• Education: BSc in Computer Science & Engineering, Daffodil International University (2022–2026).`,

    skills: `[TECHNICAL ARSENAL & STACK]
⚡ Frontend & CMS:   React 19, Next.js, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Zustand, GSAP, Three.js, Wix/Shopify Headless
🔥 Backend & Rust:   Node.js, Express, Rust (Tokio, Axum, SQLx), PostgreSQL, Prisma, MongoDB, Redis/Valkey, GraphQL, Socket.IO, Stripe
📱 Mobile & Desktop: React Native, Expo SDK, Kotlin, iced, egui, Ratatui, Tauri, Electron
🚀 DevOps & HomeLab: Docker Compose, Proxmox/KVM, Linux, Nginx, Caddy, Cloudflare Tunnels, Tailscale, WireGuard, GitHub Actions
🤖 AI & Automation:  n8n Workflows, MCP Servers, Claude/OpenAI APIs, Ollama, RAG, Playwright E2E, Vitest
🔌 IoT & Embedded:   ESP32, Arduino, Raspberry Pi, MQTT, OpenCV, Home Assistant`,

    projects: `[SELECTED WORK & OPEN SOURCE]
• Glyph (Rust / iced / Tokio / russh / MCP): Native SSH client, SFTP browser, tunnel manager & encrypted vault
• Rustcord (Rust / Axum / PostgreSQL / egui): Self-hosted chat and voice server with native desktop client
• NRAT Labs Client Platforms: Prestige HCS, Elite Teen Counseling, Cuply, 1of1hx, Procrastinating.com, House & Paw
• Explore all 33+ projects at: https://toha.nratlabs.com/`,

    stats: `[GITHUB ANALYTICS]
Powered by third-party live APIs (github-profile-summary-cards, github-readme-stats, streak-stats & ghchart):
• Profile: https://github.com/TheLunatic1
• Portfolio Activity & Snake Graph: https://toha.nratlabs.com/`,

    contact: `[CONNECT WITH SALMAN]
🌐 Portfolio:  https://toha.nratlabs.com/
🚀 Studio:     https://www.nratlabs.com/
📧 Email:      ishrak1846@gmail.com
📱 WhatsApp:   https://wa.me/8801780106916
🐙 GitHub:     https://github.com/TheLunatic1
💼 LinkedIn:   https://www.linkedin.com/in/salman-toha/
𝕏  Twitter/X:  https://x.com/SalmanToha_`
  };

  shellInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = shellInput.value.trim().toLowerCase();
      shellInput.value = '';

      if (!inputVal) return;

      const echoEl = document.createElement('p');
      echoEl.innerHTML = `<span class="prompt-symbol">salman@nratlabs:~$</span> ${inputVal.replace(/</g, '&lt;').replace(/>/g, '&gt;')}`;
      shellOutput.appendChild(echoEl);

      if (inputVal === 'clear') {
        shellOutput.innerHTML = `<p class="sys-msg">Terminal cleared. Type <span class="cmd-highlight">help</span> for commands.</p>`;
        return;
      }

      const responseText = commands[inputVal] || `Command not found: "${inputVal}". Type "help" to see available commands.`;
      const responseEl = document.createElement('p');
      responseEl.className = 'output-msg';
      responseEl.textContent = responseText;
      shellOutput.appendChild(responseEl);

      shellOutput.scrollTop = shellOutput.scrollHeight;
    }
  });

  document.querySelector('.interactive-shell').addEventListener('click', () => {
    shellInput.focus();
  });
});
