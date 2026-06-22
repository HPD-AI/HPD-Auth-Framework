---
layout: home
title: HPD Auth Framework
description: Embedded auth for .NET applications, from login to admin operations.
---
<section class="auth-hero">
  <div class="auth-hero-copy">
    <div class="auth-kicker">
      <span class="auth-kicker-dot"></span>
      Auth stays in your app
    </div>
    <h1>Hosted-auth ergonomics.<br><span>Embedded .NET control.</span></h1>
    <p class="auth-hero-lede">
      HPD Auth gives ASP.NET Core applications a complete identity surface:
      signup, login, sessions, two-factor auth, passkeys, OAuth, admin actions,
      and audit events without running a separate auth service.
    </p>
    <div class="auth-actions">
      <a class="auth-button auth-button-primary" href="./Getting%20Started/02%20Quick%20Start">
        Start with auth endpoints
        <span aria-hidden="true">→</span>
      </a>
      <a class="auth-button auth-button-secondary" href="./Core%20Concepts/01%20Authentication">
        Understand the model
      </a>
    </div>
    <div class="auth-hero-meta" aria-label="Framework highlights">
      <span><b>01</b> Your database</span>
      <span><b>02</b> REST-first flows</span>
      <span><b>03</b> Admin and audit built in</span>
    </div>
  </div>
  <div class="auth-console" aria-label="HPD Auth request flow preview">
    <div class="auth-console-bar">
      <div class="auth-window-dots" aria-hidden="true"><i></i><i></i><i></i></div>
      <span>auth-flow.http</span>
      <span class="auth-run-state"><i></i> protected</span>
    </div>
    <div class="auth-request-card">
      <small>POST</small>
      <strong>/api/auth/token</strong>
      <span>JWT + Cookie dual-auth</span>
    </div>
    <div class="auth-flow">
      <div><span>1</span><b>Validate identity</b><small>Password, OAuth, passkey, or token refresh</small></div>
      <div><span>2</span><b>Issue session</b><small>Device-aware refresh token and revocation state</small></div>
      <div><span>3</span><b>Emit event</b><small>Audit log, observer hooks, and admin visibility</small></div>
    </div>
    <div class="auth-response-grid">
      <div><span>STATUS</span><strong>200 OK</strong></div>
      <div><span>SESSION</span><strong>active</strong></div>
      <div><span>AUDIT</span><strong>recorded</strong></div>
    </div>
  </div>
</section>

<section class="auth-lanes" aria-label="HPD Auth capabilities">
  <a href="./API%20Reference/01%20Auth">
    <span>01</span>
    <div><strong>Authenticate</strong><small>Signup, login, recovery, confirmation</small></div>
    <i>→</i>
  </a>
  <a href="./API%20Reference/02%20Sessions">
    <span>02</span>
    <div><strong>Manage sessions</strong><small>Refresh, revoke, inspect active devices</small></div>
    <i>→</i>
  </a>
  <a href="./API%20Reference/03%20TwoFactor">
    <span>03</span>
    <div><strong>Raise assurance</strong><small>TOTP, passkeys, OAuth provider flows</small></div>
    <i>→</i>
  </a>
  <a href="./API%20Reference/06%20Admin">
    <span>04</span>
    <div><strong>Operate</strong><small>Admin actions, roles, claims, audit trails</small></div>
  </a>
</section>

<section class="auth-principles">
  <div class="auth-section-heading">
    <p class="auth-kicker">Built for app-owned identity</p>
    <h2>The boundary is clear: HPD Auth handles flows, your app keeps control.</h2>
    <p>
      The framework wraps ASP.NET Core Identity primitives and exposes a clean
      API surface, so teams can ship production auth without giving up data
      locality, policy control, or operational visibility.
    </p>
  </div>
  <div class="auth-card-grid">
    <a class="auth-card auth-card-session" href="./Core%20Concepts/02%20Sessions">
      <span>SESSION / 01</span>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect x="14" y="18" width="52" height="44" rx="9"/>
        <path d="M25 33h30M25 47h20"/>
        <circle cx="57" cy="52" r="8"/>
        <path d="M54 52l2 2 5-6"/>
      </svg>
      <h3>Sessions are first-class</h3>
      <p>Track devices, revoke tokens, rotate stamps, and model logout flows without custom plumbing.</p>
      <b>Explore sessions →</b>
    </a>
    <a class="auth-card auth-card-security" href="./Security/01%20Session%20Revocation">
      <span>SECURITY / 02</span>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 10l24 9v17c0 17-10 28-24 34-14-6-24-17-24-34V19l24-9z"/>
        <path d="M30 40l7 7 15-17"/>
      </svg>
      <h3>Security is operational</h3>
      <p>Policies, metadata, lockout, revocation, and disclosure guidance are documented as runtime concerns.</p>
      <b>Review security →</b>
    </a>
    <a class="auth-card auth-card-events" href="./Core%20Concepts/04%20Events">
      <span>EVENTS / 03</span>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="18" cy="40" r="7"/><circle cx="40" cy="22" r="7"/><circle cx="62" cy="40" r="7"/><circle cx="40" cy="58" r="7"/>
        <path d="M24 36l10-8M46 27l10 8M56 44l-10 9M34 53l-10-9"/>
      </svg>
      <h3>Every important flow can speak</h3>
      <p>Auth events make login, logout, registration, password reset, and admin actions observable.</p>
      <b>Use events →</b>
    </a>
  </div>
</section>

<section class="auth-code-section">
  <div class="auth-code-copy">
    <p class="auth-kicker">Install, configure, map</p>
    <h2>A full auth API starts in <code>Program.cs</code>.</h2>
    <p>
      Add the packages you need, configure the app-level policies, then map the
      endpoints your frontend already expects to call.
    </p>
    <ul>
      <li><span>1</span> Use JWT, cookies, or both with automatic routing.</li>
      <li><span>2</span> Add audit, two-factor, OAuth, and admin features incrementally.</li>
      <li><span>3</span> Keep the implementation embedded in your deployment boundary.</li>
    </ul>
    <a href="./Getting%20Started/03%20Configuration%20Reference">Open configuration reference →</a>
  </div>
  <div class="auth-code-window">
    <div class="auth-code-title">
      <span>Program.cs</span>
      <span>HPD Auth</span>
    </div>
    <div class="auth-code-body">
      <div><span class="auth-code-key">builder</span>.Services</div>
      <div>&nbsp;&nbsp;.AddHPDAuth(options =&gt;</div>
      <div>&nbsp;&nbsp;{</div>
      <div>&nbsp;&nbsp;&nbsp;&nbsp;options.AppName = <span class="auth-code-string">"Portal"</span>;</div>
      <div>&nbsp;&nbsp;&nbsp;&nbsp;options.Jwt.Secret = <span class="auth-code-string">"..."</span>;</div>
      <div>&nbsp;&nbsp;})</div>
      <div>&nbsp;&nbsp;.AddAuthentication()</div>
      <div>&nbsp;&nbsp;.AddAudit()</div>
      <div>&nbsp;&nbsp;.AddTwoFactor()</div>
      <div>&nbsp;&nbsp;.AddAdmin();</div>
      <div>&nbsp;</div>
      <div><span class="auth-code-key">app</span>.UseHPDAuth();</div>
      <div><span class="auth-code-key">app</span>.MapHPDAuthEndpoints();</div>
      <div><span class="auth-code-key">app</span>.MapHPDAdminEndpoints();</div>
    </div>
    <div class="auth-code-output">
      <span>ROUTES</span>
      <b>/api/auth/*</b>
      <b>/api/admin/*</b>
      <i>ready</i>
    </div>
  </div>
</section>
