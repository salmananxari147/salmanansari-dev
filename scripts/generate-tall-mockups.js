import { writeFileSync } from 'node:fs';

// 1. NexaFlow CRM (Tall 800 x 1800)
const nexaflowSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1800" width="800" height="1800">
  <defs>
    <linearGradient id="c-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0a0d14"/>
      <stop offset="100%" stop-color="#06070a"/>
    </linearGradient>
    <linearGradient id="c-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#141824"/>
      <stop offset="100%" stop-color="#0d111a"/>
    </linearGradient>
    <linearGradient id="c-accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#fb923c"/>
    </linearGradient>
    <linearGradient id="c-chart" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#f97316" stop-opacity="0.0"/>
    </linearGradient>
  </defs>

  <rect width="800" height="1800" fill="url(#c-bg)"/>

  <!-- Top App Navbar -->
  <rect width="800" height="70" fill="#0d111b" stroke="#1e2433" stroke-width="1"/>
  <circle cx="45" cy="35" r="14" fill="url(#c-accent)"/>
  <text x="70" y="42" fill="#ffffff" font-family="Segoe UI, sans-serif" font-size="20" font-weight="800">NexaFlow</text>
  <text x="165" y="42" fill="#f97316" font-family="Segoe UI, sans-serif" font-size="14" font-weight="700">CRM &amp; PIPELINE</text>

  <rect x="360" y="20" width="260" height="32" rx="16" fill="#141926" stroke="#252c3d" stroke-width="1"/>
  <text x="390" y="41" fill="#64748b" font-family="Segoe UI, sans-serif" font-size="13">Search deals, clients, tasks...</text>
  <circle cx="730" cy="35" r="16" fill="#1e2538"/>
  <circle cx="765" cy="35" r="16" fill="#f97316"/>
  <text x="760" y="40" fill="#ffffff" font-family="Segoe UI, sans-serif" font-size="12" font-weight="bold">SA</text>

  <!-- Metric Cards Row -->
  <g transform="translate(40, 100)">
    <!-- Card 1 -->
    <rect width="165" height="100" rx="14" fill="url(#c-card)" stroke="#222a3d"/>
    <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">TOTAL PIPELINE</text>
    <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">$148,250</text>
    <text x="18" y="86" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="600">+18.4% this mo</text>

    <!-- Card 2 -->
    <g transform="translate(185, 0)">
      <rect width="165" height="100" rx="14" fill="url(#c-card)" stroke="#222a3d"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">ACTIVE LEADS</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">1,428</text>
      <text x="18" y="86" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="600">42 new today</text>
    </g>

    <!-- Card 3 -->
    <g transform="translate(370, 0)">
      <rect width="165" height="100" rx="14" fill="url(#c-card)" stroke="#222a3d"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">CONVERSION</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">28.4%</text>
      <text x="18" y="86" fill="#a855f7" font-family="Segoe UI" font-size="11" font-weight="600">Industry leader</text>
    </g>

    <!-- Card 4 -->
    <g transform="translate(555, 0)">
      <rect width="165" height="100" rx="14" fill="url(#c-card)" stroke="#222a3d"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">DEALS CLOSED</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">94</text>
      <text x="18" y="86" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="600">Goal: 85 (Exceeded)</text>
    </g>
  </g>

  <!-- Sales Pipeline Kanban Board -->
  <g transform="translate(40, 230)">
    <text x="0" y="22" fill="#ffffff" font-family="Segoe UI" font-size="18" font-weight="700">Deals Pipeline Stage View</text>
    <rect x="580" y="2" width="140" height="30" rx="6" fill="#f97316"/>
    <text x="615" y="22" fill="#ffffff" font-family="Segoe UI" font-size="12" font-weight="700">+ New Deal</text>

    <!-- Column 1: Discovery -->
    <g transform="translate(0, 45)">
      <rect width="225" height="380" rx="12" fill="#0f1420" stroke="#1e2638"/>
      <rect x="14" y="14" width="8" height="8" rx="4" fill="#38bdf8"/>
      <text x="30" y="23" fill="#cbd5e1" font-family="Segoe UI" font-size="13" font-weight="700">Lead Discovery (4)</text>
      
      <!-- Deal card 1 -->
      <g transform="translate(12, 42)">
        <rect width="201" height="90" rx="8" fill="#161c2c" stroke="#252f44"/>
        <text x="14" y="24" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Nexus Cloud Corp</text>
        <text x="14" y="44" fill="#94a3b8" font-family="Segoe UI" font-size="11">Enterprise License</text>
        <rect x="14" y="58" width="70" height="20" rx="4" fill="#f97316" fill-opacity="0.15"/>
        <text x="24" y="72" fill="#f97316" font-family="Segoe UI" font-size="11" font-weight="700">$24,000</text>
      </g>
      <!-- Deal card 2 -->
      <g transform="translate(12, 145)">
        <rect width="201" height="90" rx="8" fill="#161c2c" stroke="#252f44"/>
        <text x="14" y="24" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Apex Marketing UK</text>
        <text x="14" y="44" fill="#94a3b8" font-family="Segoe UI" font-size="11">Custom CRM Setup</text>
        <rect x="14" y="58" width="60" height="20" rx="4" fill="#38bdf8" fill-opacity="0.15"/>
        <text x="24" y="72" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="700">$9,500</text>
      </g>
      <!-- Deal card 3 -->
      <g transform="translate(12, 248)">
        <rect width="201" height="90" rx="8" fill="#161c2c" stroke="#252f44"/>
        <text x="14" y="24" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Global FinTech Ltd</text>
        <text x="14" y="44" fill="#94a3b8" font-family="Segoe UI" font-size="11">API Integration</text>
        <rect x="14" y="58" width="70" height="20" rx="4" fill="#22c55e" fill-opacity="0.15"/>
        <text x="24" y="72" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="700">$16,200</text>
      </g>
    </g>

    <!-- Column 2: Proposal Sent -->
    <g transform="translate(248, 45)">
      <rect width="225" height="380" rx="12" fill="#0f1420" stroke="#1e2638"/>
      <rect x="14" y="14" width="8" height="8" rx="4" fill="#f59e0b"/>
      <text x="30" y="23" fill="#cbd5e1" font-family="Segoe UI" font-size="13" font-weight="700">Proposal Sent (3)</text>
      
      <g transform="translate(12, 42)">
        <rect width="201" height="90" rx="8" fill="#161c2c" stroke="#252f44"/>
        <text x="14" y="24" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Alpha Logistics Int.</text>
        <text x="14" y="44" fill="#94a3b8" font-family="Segoe UI" font-size="11">Fleet Dispatch Sync</text>
        <rect x="14" y="58" width="70" height="20" rx="4" fill="#f97316" fill-opacity="0.15"/>
        <text x="24" y="72" fill="#f97316" font-family="Segoe UI" font-size="11" font-weight="700">$38,000</text>
      </g>
      <g transform="translate(12, 145)">
        <rect width="201" height="90" rx="8" fill="#161c2c" stroke="#252f44"/>
        <text x="14" y="24" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Vanguard Dynamics</text>
        <text x="14" y="44" fill="#94a3b8" font-family="Segoe UI" font-size="11">Annual Retainer</text>
        <rect x="14" y="58" width="70" height="20" rx="4" fill="#22c55e" fill-opacity="0.15"/>
        <text x="24" y="72" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="700">$18,500</text>
      </g>
    </g>

    <!-- Column 3: Won / Contract -->
    <g transform="translate(496, 45)">
      <rect width="224" height="380" rx="12" fill="#0f1420" stroke="#1e2638"/>
      <rect x="14" y="14" width="8" height="8" rx="4" fill="#22c55e"/>
      <text x="30" y="23" fill="#cbd5e1" font-family="Segoe UI" font-size="13" font-weight="700">Closed Won (5)</text>
      
      <g transform="translate(12, 42)">
        <rect width="200" height="90" rx="8" fill="#161c2c" stroke="#252f44"/>
        <text x="14" y="24" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Velora Retail Network</text>
        <text x="14" y="44" fill="#94a3b8" font-family="Segoe UI" font-size="11">Multi-store Sync</text>
        <rect x="14" y="58" width="70" height="20" rx="4" fill="#22c55e" fill-opacity="0.15"/>
        <text x="24" y="72" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="700">$42,000</text>
      </g>
    </g>
  </g>

  <!-- Performance Analytics Graph Section -->
  <g transform="translate(40, 680)">
    <rect width="720" height="300" rx="14" fill="url(#c-card)" stroke="#222a3d"/>
    <text x="24" y="36" fill="#ffffff" font-family="Segoe UI" font-size="16" font-weight="700">Monthly Revenue &amp; Deal Trajectory</text>
    <text x="24" y="58" fill="#94a3b8" font-family="Segoe UI" font-size="12">Actual Sales vs Forecasted Targets</text>

    <!-- Chart Grid Lines -->
    <line x1="60" y1="90" x2="680" y2="90" stroke="#1e2538" stroke-width="1" stroke-dasharray="4"/>
    <line x1="60" y1="140" x2="680" y2="140" stroke="#1e2538" stroke-width="1" stroke-dasharray="4"/>
    <line x1="60" y1="190" x2="680" y2="190" stroke="#1e2538" stroke-width="1" stroke-dasharray="4"/>
    <line x1="60" y1="240" x2="680" y2="240" stroke="#1e2538" stroke-width="1"/>

    <!-- Area chart polygon -->
    <polygon points="60,240 60,200 160,170 260,195 360,140 460,110 560,130 660,85 660,240" fill="url(#c-chart)"/>
    <polyline points="60,200 160,170 260,195 360,140 460,110 560,130 660,85" fill="none" stroke="#f97316" stroke-width="3"/>
    
    <!-- Points -->
    <circle cx="160" cy="170" r="5" fill="#f97316"/>
    <circle cx="360" cy="140" r="5" fill="#f97316"/>
    <circle cx="460" cy="110" r="5" fill="#f97316"/>
    <circle cx="660" cy="85" r="6" fill="#ffffff" stroke="#f97316" stroke-width="3"/>

    <!-- Month Labels -->
    <text x="50" y="265" fill="#64748b" font-family="Segoe UI" font-size="11">Jan</text>
    <text x="150" y="265" fill="#64748b" font-family="Segoe UI" font-size="11">Feb</text>
    <text x="250" y="265" fill="#64748b" font-family="Segoe UI" font-size="11">Mar</text>
    <text x="350" y="265" fill="#64748b" font-family="Segoe UI" font-size="11">Apr</text>
    <text x="450" y="265" fill="#64748b" font-family="Segoe UI" font-size="11">May</text>
    <text x="550" y="265" fill="#64748b" font-family="Segoe UI" font-size="11">Jun</text>
    <text x="650" y="265" fill="#f97316" font-family="Segoe UI" font-size="11" font-weight="700">Jul</text>
  </g>

  <!-- Client Contacts Directory Table -->
  <g transform="translate(40, 1010)">
    <rect width="720" height="420" rx="14" fill="url(#c-card)" stroke="#222a3d"/>
    <text x="24" y="38" fill="#ffffff" font-family="Segoe UI" font-size="16" font-weight="700">Active Client Accounts &amp; Communications</text>

    <!-- Table Header -->
    <rect x="20" y="58" width="680" height="36" rx="6" fill="#161b2a"/>
    <text x="40" y="81" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="700">CLIENT / COMPANY</text>
    <text x="260" y="81" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="700">CONTACT PERSON</text>
    <text x="440" y="81" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="700">PIPELINE VALUE</text>
    <text x="590" y="81" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="700">STATUS</text>

    <!-- Row 1 -->
    <line x1="20" y1="140" x2="700" y2="140" stroke="#1f273b"/>
    <circle cx="45" cy="115" r="14" fill="#f97316"/>
    <text x="40" y="119" fill="#fff" font-family="Segoe UI" font-size="10" font-weight="bold">NC</text>
    <text x="70" y="115" fill="#fff" font-family="Segoe UI" font-size="13" font-weight="600">Nexus Cloud Corp</text>
    <text x="70" y="130" fill="#64748b" font-family="Segoe UI" font-size="11">Cloud Infrastructure</text>
    <text x="260" y="122" fill="#cbd5e1" font-family="Segoe UI" font-size="13">David Henderson</text>
    <text x="440" y="122" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">$24,000</text>
    <rect x="590" y="108" width="75" height="22" rx="11" fill="#22c55e" fill-opacity="0.15"/>
    <text x="606" y="123" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="700">Active</text>

    <!-- Row 2 -->
    <line x1="20" y1="200" x2="700" y2="200" stroke="#1f273b"/>
    <circle cx="45" cy="175" r="14" fill="#38bdf8"/>
    <text x="40" y="179" fill="#fff" font-family="Segoe UI" font-size="10" font-weight="bold">AM</text>
    <text x="70" y="175" fill="#fff" font-family="Segoe UI" font-size="13" font-weight="600">Apex Marketing UK</text>
    <text x="70" y="190" fill="#64748b" font-family="Segoe UI" font-size="11">Growth &amp; Digital</text>
    <text x="260" y="182" fill="#cbd5e1" font-family="Segoe UI" font-size="13">Sophie Taylor</text>
    <text x="440" y="182" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">$9,500</text>
    <rect x="590" y="168" width="75" height="22" rx="11" fill="#f59e0b" fill-opacity="0.15"/>
    <text x="604" y="183" fill="#f59e0b" font-family="Segoe UI" font-size="11" font-weight="700">Pending</text>

    <!-- Row 3 -->
    <line x1="20" y1="260" x2="700" y2="260" stroke="#1f273b"/>
    <circle cx="45" cy="235" r="14" fill="#a855f7"/>
    <text x="40" y="239" fill="#fff" font-family="Segoe UI" font-size="10" font-weight="bold">GF</text>
    <text x="70" y="235" fill="#fff" font-family="Segoe UI" font-size="13" font-weight="600">Global FinTech Ltd</text>
    <text x="70" y="250" fill="#64748b" font-family="Segoe UI" font-size="11">Banking Systems</text>
    <text x="260" y="242" fill="#cbd5e1" font-family="Segoe UI" font-size="13">Alexander Vance</text>
    <text x="440" y="242" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">$16,200</text>
    <rect x="590" y="228" width="75" height="22" rx="11" fill="#22c55e" fill-opacity="0.15"/>
    <text x="606" y="243" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="700">Active</text>

    <!-- Row 4 -->
    <line x1="20" y1="320" x2="700" y2="320" stroke="#1f273b"/>
    <circle cx="45" cy="295" r="14" fill="#f43f5e"/>
    <text x="40" y="299" fill="#fff" font-family="Segoe UI" font-size="10" font-weight="bold">AL</text>
    <text x="70" y="295" fill="#fff" font-family="Segoe UI" font-size="13" font-weight="600">Alpha Logistics Int.</text>
    <text x="70" y="310" fill="#64748b" font-family="Segoe UI" font-size="11">Supply Chain Mgmt</text>
    <text x="260" y="302" fill="#cbd5e1" font-family="Segoe UI" font-size="13">Marcus Sterling</text>
    <text x="440" y="302" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">$38,000</text>
    <rect x="590" y="288" width="75" height="22" rx="11" fill="#38bdf8" fill-opacity="0.15"/>
    <text x="602" y="303" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="700">Contract</text>
  </g>

  <!-- Live Footer Banner -->
  <g transform="translate(40, 1460)">
    <rect width="720" height="260" rx="14" fill="#0d111b" stroke="#1f2638"/>
    <text x="40" y="50" fill="#ffffff" font-family="Segoe UI" font-size="20" font-weight="800">Production-Ready PHP &amp; MySQL Architecture</text>
    <text x="40" y="80" fill="#94a3b8" font-family="Segoe UI" font-size="14">Built with custom MVC, real-time AJAX search, RBAC user authentication, and data export.</text>
    <rect x="40" y="110" width="160" height="40" rx="20" fill="#f97316"/>
    <text x="68" y="135" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Explore Live CRM ↗</text>
  </g>
</svg>`;

// 2. Velora Store - Modern MERN Stack Storefront (Tall 800 x 1800)
const mernSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1800" width="800" height="1800">
  <defs>
    <linearGradient id="v-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#090a0f"/>
      <stop offset="100%" stop-color="#040508"/>
    </linearGradient>
    <linearGradient id="v-hero" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#181926"/>
      <stop offset="100%" stop-color="#0f111a"/>
    </linearGradient>
    <linearGradient id="v-accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
    <linearGradient id="v-card" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#141724"/>
      <stop offset="100%" stop-color="#0d0f18"/>
    </linearGradient>
  </defs>

  <rect width="800" height="1800" fill="url(#v-bg)"/>

  <!-- Top Announcement Bar -->
  <rect width="800" height="32" fill="url(#v-accent)"/>
  <text x="400" y="21" fill="#ffffff" text-anchor="middle" font-family="Segoe UI" font-size="12" font-weight="700">✨ VELORA STORE — SPRING LAUNCH SALE: ENJOY 20% OFF WITH CODE MERN20 ✨</text>

  <!-- Navigation Bar -->
  <rect y="32" width="800" height="70" fill="#0d0f17" stroke="#1d2233" stroke-width="1"/>
  <text x="45" y="76" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="900" letter-spacing="2">VELORA</text>
  <text x="175" y="74" fill="#a5b4fc" font-family="Segoe UI" font-size="13" font-weight="600">MEN</text>
  <text x="235" y="74" fill="#cbd5e1" font-family="Segoe UI" font-size="13" font-weight="600">WOMEN</text>
  <text x="315" y="74" fill="#cbd5e1" font-family="Segoe UI" font-size="13" font-weight="600">COLLECTIONS</text>
  <text x="435" y="74" fill="#cbd5e1" font-family="Segoe UI" font-size="13" font-weight="600">NEW ARRIVALS</text>

  <rect x="580" y="52" width="130" height="32" rx="16" fill="#171b28" stroke="#2a324b"/>
  <text x="600" y="72" fill="#94a3b8" font-family="Segoe UI" font-size="12">Search gear...</text>
  <circle cx="750" cy="68" r="14" fill="#6366f1"/>
  <text x="746" y="73" fill="#fff" font-family="Segoe UI" font-size="12" font-weight="bold">3</text>

  <!-- Hero Banner -->
  <g transform="translate(40, 125)">
    <rect width="720" height="360" rx="16" fill="url(#v-hero)" stroke="#262d42"/>
    <circle cx="560" cy="180" r="140" fill="#6366f1" opacity="0.12"/>
    <circle cx="620" cy="140" r="90" fill="#22d3ee" opacity="0.15"/>

    <rect x="45" y="45" width="110" height="24" rx="12" fill="#6366f1" fill-opacity="0.2"/>
    <text x="62" y="61" fill="#818cf8" font-family="Segoe UI" font-size="11" font-weight="700">MERN E-COMMERCE</text>

    <text x="45" y="125" fill="#ffffff" font-family="Segoe UI" font-size="38" font-weight="800">Next-Gen Streetwear</text>
    <text x="45" y="170" fill="#ffffff" font-family="Segoe UI" font-size="38" font-weight="800">&amp; Minimalist Apparel</text>
    <text x="45" y="215" fill="#94a3b8" font-family="Segoe UI" font-size="15">Built with React, Redux Toolkit, Node.js REST API, and MongoDB Atlas.</text>

    <rect x="45" y="255" width="145" height="46" rx="23" fill="url(#v-accent)"/>
    <text x="75" y="284" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Shop Collection ↗</text>

    <rect x="205" y="255" width="135" height="46" rx="23" fill="#1a2030" stroke="#333f5c"/>
    <text x="235" y="284" fill="#cbd5e1" font-family="Segoe UI" font-size="14" font-weight="600">View Lookbook</text>
  </g>

  <!-- Product Categories Carousel -->
  <g transform="translate(40, 515)">
    <text x="0" y="20" fill="#ffffff" font-family="Segoe UI" font-size="20" font-weight="800">Featured Categories</text>
    
    <g transform="translate(0, 40)">
      <!-- Cat 1 -->
      <rect width="165" height="110" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
      <circle cx="82" cy="45" r="22" fill="#6366f1" fill-opacity="0.2"/>
      <text x="82" y="85" fill="#ffffff" text-anchor="middle" font-family="Segoe UI" font-size="13" font-weight="700">Oversized Tees</text>

      <!-- Cat 2 -->
      <g transform="translate(185, 0)">
        <rect width="165" height="110" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <circle cx="82" cy="45" r="22" fill="#22d3ee" fill-opacity="0.2"/>
        <text x="82" y="85" fill="#ffffff" text-anchor="middle" font-family="Segoe UI" font-size="13" font-weight="700">Cargo Pants</text>
      </g>

      <!-- Cat 3 -->
      <g transform="translate(370, 0)">
        <rect width="165" height="110" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <circle cx="82" cy="45" r="22" fill="#f43f5e" fill-opacity="0.2"/>
        <text x="82" y="85" fill="#ffffff" text-anchor="middle" font-family="Segoe UI" font-size="13" font-weight="700">Tech Jackets</text>
      </g>

      <!-- Cat 4 -->
      <g transform="translate(555, 0)">
        <rect width="165" height="110" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <circle cx="82" cy="45" r="22" fill="#a855f7" fill-opacity="0.2"/>
        <text x="82" y="85" fill="#ffffff" text-anchor="middle" font-family="Segoe UI" font-size="13" font-weight="700">Accessories</text>
      </g>
    </g>
  </g>

  <!-- Product Catalog Grid -->
  <g transform="translate(40, 695)">
    <text x="0" y="24" fill="#ffffff" font-family="Segoe UI" font-size="22" font-weight="800">Trending Drops</text>
    <text x="0" y="48" fill="#94a3b8" font-family="Segoe UI" font-size="13">Real-time state synchronization via Redux Toolkit &amp; JWT auth</text>

    <!-- Grid row 1 -->
    <g transform="translate(0, 70)">
      <!-- Item 1 -->
      <rect width="225" height="310" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
      <rect x="12" y="12" width="201" height="170" rx="8" fill="#181d2c"/>
      <circle cx="112" cy="97" r="45" fill="#6366f1" fill-opacity="0.25"/>
      <text x="18" y="210" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Aero Tech Parka</text>
      <text x="18" y="230" fill="#94a3b8" font-family="Segoe UI" font-size="11">Waterproof · Tactical</text>
      <text x="18" y="260" fill="#818cf8" font-family="Segoe UI" font-size="16" font-weight="800">$128.00</text>
      <rect x="140" y="242" width="70" height="28" rx="6" fill="#6366f1"/>
      <text x="156" y="260" fill="#fff" font-family="Segoe UI" font-size="11" font-weight="700">+ Add</text>

      <!-- Item 2 -->
      <g transform="translate(248, 0)">
        <rect width="225" height="310" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <rect x="12" y="12" width="201" height="170" rx="8" fill="#181d2c"/>
        <circle cx="112" cy="97" r="45" fill="#22d3ee" fill-opacity="0.25"/>
        <text x="18" y="210" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Cyber Acid Hoodie</text>
        <text x="18" y="230" fill="#94a3b8" font-family="Segoe UI" font-size="11">Heavyweight Fleece</text>
        <text x="18" y="260" fill="#22d3ee" font-family="Segoe UI" font-size="16" font-weight="800">$84.00</text>
        <rect x="140" y="242" width="70" height="28" rx="6" fill="#22d3ee"/>
        <text x="156" y="260" fill="#0f172a" font-family="Segoe UI" font-size="11" font-weight="700">+ Add</text>
      </g>

      <!-- Item 3 -->
      <g transform="translate(496, 0)">
        <rect width="224" height="310" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <rect x="12" y="12" width="200" height="170" rx="8" fill="#181d2c"/>
        <circle cx="112" cy="97" r="45" fill="#f43f5e" fill-opacity="0.25"/>
        <text x="18" y="210" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Modular Cargo V2</text>
        <text x="18" y="230" fill="#94a3b8" font-family="Segoe UI" font-size="11">Reinforced Ripstop</text>
        <text x="18" y="260" fill="#f43f5e" font-family="Segoe UI" font-size="16" font-weight="800">$95.00</text>
        <rect x="140" y="242" width="70" height="28" rx="6" fill="#f43f5e"/>
        <text x="156" y="260" fill="#fff" font-family="Segoe UI" font-size="11" font-weight="700">+ Add</text>
      </g>
    </g>

    <!-- Grid row 2 -->
    <g transform="translate(0, 410)">
      <!-- Item 4 -->
      <rect width="225" height="310" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
      <rect x="12" y="12" width="201" height="170" rx="8" fill="#181d2c"/>
      <circle cx="112" cy="97" r="45" fill="#a855f7" fill-opacity="0.25"/>
      <text x="18" y="210" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Vortex Sneaker 01</text>
      <text x="18" y="230" fill="#94a3b8" font-family="Segoe UI" font-size="11">Cushioned Midsole</text>
      <text x="18" y="260" fill="#a855f7" font-family="Segoe UI" font-size="16" font-weight="800">$165.00</text>
      <rect x="140" y="242" width="70" height="28" rx="6" fill="#a855f7"/>
      <text x="156" y="260" fill="#fff" font-family="Segoe UI" font-size="11" font-weight="700">+ Add</text>

      <!-- Item 5 -->
      <g transform="translate(248, 0)">
        <rect width="225" height="310" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <rect x="12" y="12" width="201" height="170" rx="8" fill="#181d2c"/>
        <circle cx="112" cy="97" r="45" fill="#f59e0b" fill-opacity="0.25"/>
        <text x="18" y="210" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Solar Utility Vest</text>
        <text x="18" y="230" fill="#94a3b8" font-family="Segoe UI" font-size="11">Multi-pocket Tech</text>
        <text x="18" y="260" fill="#f59e0b" font-family="Segoe UI" font-size="16" font-weight="800">$78.00</text>
        <rect x="140" y="242" width="70" height="28" rx="6" fill="#f59e0b"/>
        <text x="156" y="260" fill="#0f172a" font-family="Segoe UI" font-size="11" font-weight="700">+ Add</text>
      </g>

      <!-- Item 6 -->
      <g transform="translate(496, 0)">
        <rect width="224" height="310" rx="12" fill="url(#v-card)" stroke="#232a3d"/>
        <rect x="12" y="12" width="200" height="170" rx="8" fill="#181d2c"/>
        <circle cx="112" cy="97" r="45" fill="#22c55e" fill-opacity="0.25"/>
        <text x="18" y="210" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">Stealth Sling Bag</text>
        <text x="18" y="230" fill="#94a3b8" font-family="Segoe UI" font-size="11">Cordura Weatherproof</text>
        <text x="18" y="260" fill="#22c55e" font-family="Segoe UI" font-size="16" font-weight="800">$54.00</text>
        <rect x="140" y="242" width="70" height="28" rx="6" fill="#22c55e"/>
        <text x="156" y="260" fill="#fff" font-family="Segoe UI" font-size="11" font-weight="700">+ Add</text>
      </g>
    </g>
  </g>

  <!-- Checkout & Security Badges Footer -->
  <g transform="translate(40, 1480)">
    <rect width="720" height="240" rx="14" fill="#0d0f17" stroke="#1e2436"/>
    <text x="40" y="45" fill="#ffffff" font-family="Segoe UI" font-size="18" font-weight="700">Full-Stack MERN Architecture</text>
    <text x="40" y="72" fill="#94a3b8" font-family="Segoe UI" font-size="13">JWT authentication, persistent Redux cart state, MongoDB Atlas indexing, and Express.js REST API.</text>
    
    <rect x="40" y="105" width="170" height="42" rx="21" fill="url(#v-accent)"/>
    <text x="65" y="131" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Launch Velora Store ↗</text>
  </g>
</svg>`;

// 3. Student Management System - ASP.NET Core & SQL Server (Tall 800 x 1800)
const studentSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1800" width="800" height="1800">
  <defs>
    <linearGradient id="s-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0a0d18"/>
      <stop offset="100%" stop-color="#05070d"/>
    </linearGradient>
    <linearGradient id="s-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#131929"/>
      <stop offset="100%" stop-color="#0e1320"/>
    </linearGradient>
    <linearGradient id="s-accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>

  <rect width="800" height="1800" fill="url(#s-bg)"/>

  <!-- Top Academic Navigation Bar -->
  <rect width="800" height="70" fill="#0e1424" stroke="#1f2940" stroke-width="1"/>
  <rect x="40" y="18" width="34" height="34" rx="8" fill="url(#s-accent)"/>
  <text x="48" y="42" fill="#ffffff" font-family="Segoe UI" font-size="20" font-weight="900">🎓</text>
  <text x="86" y="38" fill="#ffffff" font-family="Segoe UI" font-size="18" font-weight="800">CAMPUS CORE</text>
  <text x="86" y="54" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="700">STUDENT INFORMATION SYSTEM (ASP.NET CORE &amp; SQL SERVER)</text>

  <rect x="520" y="20" width="180" height="32" rx="16" fill="#151e33" stroke="#253456"/>
  <text x="540" y="41" fill="#94a3b8" font-family="Segoe UI" font-size="12">Search Roll # or Student...</text>
  <circle cx="750" cy="35" r="16" fill="#3b82f6"/>
  <text x="744" y="40" fill="#ffffff" font-family="Segoe UI" font-size="12" font-weight="bold">SA</text>

  <!-- Metric Overview Cards -->
  <g transform="translate(40, 100)">
    <rect width="165" height="100" rx="14" fill="url(#s-card)" stroke="#202c47"/>
    <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">ENROLLED STUDENTS</text>
    <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">4,892</text>
    <text x="18" y="86" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="600">Active Fall 2026</text>

    <g transform="translate(185, 0)">
      <rect width="165" height="100" rx="14" fill="url(#s-card)" stroke="#202c47"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">ACTIVE COURSES</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">126</text>
      <text x="18" y="86" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="600">Across 8 Departments</text>
    </g>

    <g transform="translate(370, 0)">
      <rect width="165" height="100" rx="14" fill="url(#s-card)" stroke="#202c47"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">ATTENDANCE RATE</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">93.8%</text>
      <text x="18" y="86" fill="#3b82f6" font-family="Segoe UI" font-size="11" font-weight="600">+2.4% vs last term</text>
    </g>

    <g transform="translate(555, 0)">
      <rect width="165" height="100" rx="14" fill="url(#s-card)" stroke="#202c47"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">AVERAGE GPA</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">3.62</text>
      <text x="18" y="86" fill="#a855f7" font-family="Segoe UI" font-size="11" font-weight="600">Dean's Honor Threshold</text>
    </g>
  </g>

  <!-- Student Directory Data Table (ASP.NET MVC Grid) -->
  <g transform="translate(40, 230)">
    <rect width="720" height="490" rx="14" fill="url(#s-card)" stroke="#202c47"/>
    <text x="24" y="38" fill="#ffffff" font-family="Segoe UI" font-size="16" font-weight="700">Student Academic Records &amp; Enrollment Transcripts</text>

    <!-- Filter Buttons -->
    <rect x="24" y="60" width="90" height="28" rx="6" fill="#3b82f6"/>
    <text x="44" y="78" fill="#ffffff" font-family="Segoe UI" font-size="11" font-weight="700">All Depts</text>
    <rect x="124" y="60" width="130" height="28" rx="6" fill="#182136" stroke="#2c3a5e"/>
    <text x="138" y="78" fill="#94a3b8" font-family="Segoe UI" font-size="11">Computer Science</text>
    <rect x="264" y="60" width="140" height="28" rx="6" fill="#182136" stroke="#2c3a5e"/>
    <text x="276" y="78" fill="#94a3b8" font-family="Segoe UI" font-size="11">Software Engineering</text>

    <!-- Table Header -->
    <rect x="20" y="105" width="680" height="34" rx="6" fill="#161e33"/>
    <text x="35" y="127" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">ROLL NO</text>
    <text x="135" y="127" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">STUDENT NAME</text>
    <text x="310" y="127" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">PROGRAM / MAJOR</text>
    <text x="480" y="127" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">SEMESTER</text>
    <text x="570" y="127" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">CGPA</text>
    <text x="640" y="127" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">STATUS</text>

    <!-- Row 1 -->
    <line x1="20" y1="180" x2="700" y2="180" stroke="#1d273f"/>
    <text x="35" y="163" fill="#38bdf8" font-family="Segoe UI" font-size="12" font-weight="700">CS-2024-014</text>
    <text x="135" y="163" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Hamza Tariq</text>
    <text x="310" y="163" fill="#cbd5e1" font-family="Segoe UI" font-size="12">BS Computer Science</text>
    <text x="480" y="163" fill="#94a3b8" font-family="Segoe UI" font-size="12">Semester 5</text>
    <text x="570" y="163" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">3.88</text>
    <rect x="635" y="150" width="55" height="20" rx="10" fill="#22c55e" fill-opacity="0.15"/>
    <text x="648" y="164" fill="#22c55e" font-family="Segoe UI" font-size="10" font-weight="700">Active</text>

    <!-- Row 2 -->
    <line x1="20" y1="235" x2="700" y2="235" stroke="#1d273f"/>
    <text x="35" y="218" fill="#38bdf8" font-family="Segoe UI" font-size="12" font-weight="700">SE-2024-082</text>
    <text x="135" y="218" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Zainab Siddiqui</text>
    <text x="310" y="218" fill="#cbd5e1" font-family="Segoe UI" font-size="12">BS Software Eng.</text>
    <text x="480" y="218" fill="#94a3b8" font-family="Segoe UI" font-size="12">Semester 6</text>
    <text x="570" y="218" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">3.94</text>
    <rect x="635" y="205" width="55" height="20" rx="10" fill="#22c55e" fill-opacity="0.15"/>
    <text x="648" y="219" fill="#22c55e" font-family="Segoe UI" font-size="10" font-weight="700">Active</text>

    <!-- Row 3 -->
    <line x1="20" y1="290" x2="700" y2="290" stroke="#1d273f"/>
    <text x="35" y="273" fill="#38bdf8" font-family="Segoe UI" font-size="12" font-weight="700">CS-2025-108</text>
    <text x="135" y="273" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Bilal Ahmed</text>
    <text x="310" y="273" fill="#cbd5e1" font-family="Segoe UI" font-size="12">BS Computer Science</text>
    <text x="480" y="273" fill="#94a3b8" font-family="Segoe UI" font-size="12">Semester 3</text>
    <text x="570" y="273" fill="#38bdf8" font-family="Segoe UI" font-size="13" font-weight="700">3.45</text>
    <rect x="635" y="260" width="55" height="20" rx="10" fill="#22c55e" fill-opacity="0.15"/>
    <text x="648" y="274" fill="#22c55e" font-family="Segoe UI" font-size="10" font-weight="700">Active</text>

    <!-- Row 4 -->
    <line x1="20" y1="345" x2="700" y2="345" stroke="#1d273f"/>
    <text x="35" y="328" fill="#38bdf8" font-family="Segoe UI" font-size="12" font-weight="700">AI-2024-037</text>
    <text x="135" y="328" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Ayesha Malik</text>
    <text x="310" y="328" fill="#cbd5e1" font-family="Segoe UI" font-size="12">BS Artificial Intel.</text>
    <text x="480" y="328" fill="#94a3b8" font-family="Segoe UI" font-size="12">Semester 4</text>
    <text x="570" y="328" fill="#22c55e" font-family="Segoe UI" font-size="13" font-weight="700">3.76</text>
    <rect x="635" y="315" width="55" height="20" rx="10" fill="#22c55e" fill-opacity="0.15"/>
    <text x="648" y="329" fill="#22c55e" font-family="Segoe UI" font-size="10" font-weight="700">Active</text>

    <!-- Row 5 -->
    <line x1="20" y1="400" x2="700" y2="400" stroke="#1d273f"/>
    <text x="35" y="383" fill="#38bdf8" font-family="Segoe UI" font-size="12" font-weight="700">DS-2023-094</text>
    <text x="135" y="383" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Daniyal Khan</text>
    <text x="310" y="383" fill="#cbd5e1" font-family="Segoe UI" font-size="12">BS Data Science</text>
    <text x="480" y="383" fill="#94a3b8" font-family="Segoe UI" font-size="12">Semester 7</text>
    <text x="570" y="383" fill="#f59e0b" font-family="Segoe UI" font-size="13" font-weight="700">3.20</text>
    <rect x="635" y="370" width="55" height="20" rx="10" fill="#f59e0b" fill-opacity="0.15"/>
    <text x="643" y="384" fill="#f59e0b" font-family="Segoe UI" font-size="10" font-weight="700">Probation</text>
  </g>

  <!-- Course Curriculum & Semester Schedule -->
  <g transform="translate(40, 750)">
    <rect width="720" height="340" rx="14" fill="url(#s-card)" stroke="#202c47"/>
    <text x="24" y="38" fill="#ffffff" font-family="Segoe UI" font-size="16" font-weight="700">Core Course Matrix &amp; Faculty Assignments</text>

    <g transform="translate(20, 60)">
      <rect width="330" height="110" rx="10" fill="#161e31" stroke="#253352"/>
      <text x="18" y="32" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">CS-301: ASP.NET Core &amp; Web APIs</text>
      <text x="18" y="54" fill="#94a3b8" font-family="Segoe UI" font-size="12">Instructor: Engr. Salman Ansari</text>
      <text x="18" y="78" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="600">Credits: 4.0 · Lab 03 · SQL Server DB</text>

      <g transform="translate(350, 0)">
        <rect width="330" height="110" rx="10" fill="#161e31" stroke="#253352"/>
        <text x="18" y="32" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">CS-304: Database Systems &amp; LINQ</text>
        <text x="18" y="54" fill="#94a3b8" font-family="Segoe UI" font-size="12">Instructor: Dr. Farhan Aziz</text>
        <text x="18" y="78" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="600">Credits: 3.0 · Entity Framework Core</text>
      </g>
    </g>

    <g transform="translate(20, 190)">
      <rect width="330" height="110" rx="10" fill="#161e31" stroke="#253352"/>
      <text x="18" y="32" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">SE-402: Software Architecture &amp; Design</text>
      <text x="18" y="54" fill="#94a3b8" font-family="Segoe UI" font-size="12">Instructor: Prof. Kamran Sheikh</text>
      <text x="18" y="78" fill="#a855f7" font-family="Segoe UI" font-size="11" font-weight="600">Credits: 3.0 · Repository &amp; Unit of Work</text>

      <g transform="translate(350, 0)">
        <rect width="330" height="110" rx="10" fill="#161e31" stroke="#253352"/>
        <text x="18" y="32" fill="#ffffff" font-family="Segoe UI" font-size="14" font-weight="700">CS-205: Object-Oriented C# Programming</text>
        <text x="18" y="54" fill="#94a3b8" font-family="Segoe UI" font-size="12">Instructor: Engr. Salman Ansari</text>
        <text x="18" y="78" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="600">Credits: 4.0 · OOP &amp; SOLID Principles</text>
      </g>
    </g>
  </g>

  <!-- Live Portal Footer -->
  <g transform="translate(40, 1120)">
    <rect width="720" height="260" rx="14" fill="#0d1424" stroke="#1e2a44"/>
    <text x="40" y="50" fill="#ffffff" font-family="Segoe UI" font-size="20" font-weight="800">ASP.NET Core MVC &amp; SQL Server Solution</text>
    <text x="40" y="80" fill="#94a3b8" font-family="Segoe UI" font-size="14">Enterprise relational database schema, Entity Framework Core migrations, LINQ optimization &amp; role security.</text>
    <rect x="40" y="115" width="180" height="42" rx="21" fill="url(#s-accent)"/>
    <text x="66" y="141" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Launch Live Portal ↗</text>
  </g>
</svg>`;

// 4. CarePulse Hospital Management System (Tall 800 x 1800)
const hospitalSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1800" width="800" height="1800">
  <defs>
    <linearGradient id="h-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0a1215"/>
      <stop offset="100%" stop-color="#04090b"/>
    </linearGradient>
    <linearGradient id="h-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#111f24"/>
      <stop offset="100%" stop-color="#0c161a"/>
    </linearGradient>
    <linearGradient id="h-accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#14b8a6"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>

  <rect width="800" height="1800" fill="url(#h-bg)"/>

  <!-- Top Healthcare Navbar -->
  <rect width="800" height="70" fill="#0c181c" stroke="#183138" stroke-width="1"/>
  <circle cx="45" cy="35" r="16" fill="url(#h-accent)"/>
  <text x="40" y="42" fill="#fff" font-family="Segoe UI" font-size="20" font-weight="bold">+</text>
  <text x="75" y="42" fill="#ffffff" font-family="Segoe UI" font-size="20" font-weight="800">CarePulse</text>
  <text x="175" y="42" fill="#2dd4bf" font-family="Segoe UI" font-size="12" font-weight="700">HOSPITAL MANAGEMENT SYSTEM</text>

  <rect x="530" y="20" width="180" height="32" rx="16" fill="#13262d" stroke="#20404a"/>
  <text x="550" y="41" fill="#94a3b8" font-family="Segoe UI" font-size="12">Search Patient EMR...</text>
  <circle cx="750" cy="35" r="16" fill="#14b8a6"/>
  <text x="744" y="40" fill="#ffffff" font-family="Segoe UI" font-size="12" font-weight="bold">DR</text>

  <!-- Medical Overview Cards -->
  <g transform="translate(40, 100)">
    <rect width="165" height="100" rx="14" fill="url(#h-card)" stroke="#1a353d"/>
    <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">INPATIENTS</text>
    <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">284</text>
    <text x="18" y="86" fill="#2dd4bf" font-family="Segoe UI" font-size="11" font-weight="600">88% Bed Occupancy</text>

    <g transform="translate(185, 0)">
      <rect width="165" height="100" rx="14" fill="url(#h-card)" stroke="#1a353d"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">DOCTORS ON DUTY</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">42</text>
      <text x="18" y="86" fill="#22c55e" font-family="Segoe UI" font-size="11" font-weight="600">12 Specialists</text>
    </g>

    <g transform="translate(370, 0)">
      <rect width="165" height="100" rx="14" fill="url(#h-card)" stroke="#1a353d"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">APPOINTMENTS</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">168</text>
      <text x="18" y="86" fill="#38bdf8" font-family="Segoe UI" font-size="11" font-weight="600">Scheduled Today</text>
    </g>

    <g transform="translate(555, 0)">
      <rect width="165" height="100" rx="14" fill="url(#h-card)" stroke="#1a353d"/>
      <text x="18" y="32" fill="#94a3b8" font-family="Segoe UI" font-size="12" font-weight="600">EMERGENCY QUEUE</text>
      <text x="18" y="66" fill="#ffffff" font-family="Segoe UI" font-size="24" font-weight="800">4</text>
      <text x="18" y="86" fill="#f43f5e" font-family="Segoe UI" font-size="11" font-weight="600">Immediate Triage</text>
    </g>
  </g>

  <!-- Doctor Consultations & EMR Table -->
  <g transform="translate(40, 230)">
    <rect width="720" height="480" rx="14" fill="url(#h-card)" stroke="#1a353d"/>
    <text x="24" y="38" fill="#ffffff" font-family="Segoe UI" font-size="16" font-weight="700">Patient Admissions &amp; Department Appointments</text>

    <rect x="20" y="65" width="680" height="34" rx="6" fill="#14262d"/>
    <text x="35" y="87" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">MRN #</text>
    <text x="135" y="87" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">PATIENT NAME</text>
    <text x="310" y="87" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">DEPARTMENT</text>
    <text x="470" y="87" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">DOCTOR</text>
    <text x="610" y="87" fill="#94a3b8" font-family="Segoe UI" font-size="11" font-weight="700">STATUS</text>

    <!-- Row 1 -->
    <line x1="20" y1="140" x2="700" y2="140" stroke="#1d3842"/>
    <text x="35" y="122" fill="#2dd4bf" font-family="Segoe UI" font-size="12" font-weight="700">CP-84920</text>
    <text x="135" y="122" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Shahid Mehmood</text>
    <text x="310" y="122" fill="#cbd5e1" font-family="Segoe UI" font-size="12">Cardiology</text>
    <text x="470" y="122" fill="#94a3b8" font-family="Segoe UI" font-size="12">Dr. Asad Qureshi</text>
    <rect x="605" y="108" width="75" height="20" rx="10" fill="#22c55e" fill-opacity="0.15"/>
    <text x="622" y="122" fill="#22c55e" font-family="Segoe UI" font-size="10" font-weight="700">Admitted</text>

    <!-- Row 2 -->
    <line x1="20" y1="195" x2="700" y2="195" stroke="#1d3842"/>
    <text x="35" y="177" fill="#2dd4bf" font-family="Segoe UI" font-size="12" font-weight="700">CP-84921</text>
    <text x="135" y="177" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Fatima Noor</text>
    <text x="310" y="177" fill="#cbd5e1" font-family="Segoe UI" font-size="12">Neurology</text>
    <text x="470" y="177" fill="#94a3b8" font-family="Segoe UI" font-size="12">Dr. Sarah Khan</text>
    <rect x="605" y="163" width="75" height="20" rx="10" fill="#38bdf8" fill-opacity="0.15"/>
    <text x="618" y="177" fill="#38bdf8" font-family="Segoe UI" font-size="10" font-weight="700">Consulting</text>

    <!-- Row 3 -->
    <line x1="20" y1="250" x2="700" y2="250" stroke="#1d3842"/>
    <text x="35" y="232" fill="#2dd4bf" font-family="Segoe UI" font-size="12" font-weight="700">CP-84922</text>
    <text x="135" y="232" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="600">Rashid Ali</text>
    <text x="310" y="232" fill="#cbd5e1" font-family="Segoe UI" font-size="12">Orthopedics</text>
    <text x="470" y="232" fill="#94a3b8" font-family="Segoe UI" font-size="12">Dr. Tariq Jamil</text>
    <rect x="605" y="218" width="75" height="20" rx="10" fill="#f59e0b" fill-opacity="0.15"/>
    <text x="616" y="232" fill="#f59e0b" font-family="Segoe UI" font-size="10" font-weight="700">Pre-Op Ward</text>
  </g>

  <!-- Live Hospital Portal Footer -->
  <g transform="translate(40, 1100)">
    <rect width="720" height="260" rx="14" fill="#0b171b" stroke="#173038"/>
    <text x="40" y="50" fill="#ffffff" font-family="Segoe UI" font-size="20" font-weight="800">Integrated Medical Hospital Portal</text>
    <text x="40" y="80" fill="#94a3b8" font-family="Segoe UI" font-size="14">PHP &amp; MySQL multi-tier enterprise hospital management system.</text>
    <rect x="40" y="115" width="180" height="42" rx="21" fill="url(#h-accent)"/>
    <text x="70" y="141" fill="#ffffff" font-family="Segoe UI" font-size="13" font-weight="700">Case Study Details ↗</text>
  </g>
</svg>`;

writeFileSync('public/assets/projects/nexaflow-crm.svg', nexaflowSvg, 'utf8');
writeFileSync('public/assets/projects/mern-ecommerce.svg', mernSvg, 'utf8');
writeFileSync('public/assets/projects/student-management-system.svg', studentSvg, 'utf8');
writeFileSync('public/assets/projects/hospital-management-system.svg', hospitalSvg, 'utf8');
console.log('Successfully generated rich tall project SVGs!');
