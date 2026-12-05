/* ==========================================================================
   Akmal Rahman — Editorial Templates (7-Route Architecture)
   ========================================================================== */

export const header = `
<header style="visibility:hidden">
  <div class="header_set flex align-items-center">
    <div class="header_side flex align-items-center">
      <a href="/" data-url="/" data-ajax="true" class="main_logo akmal_wordmark">
        <span class="wordmark_dot" aria-hidden="true"></span>
        <span>AKMAL RAHMAN</span>
      </a>
      <div class="equalizer" title="Audio muted by default">
        <span class="bar bar-1"></span>
        <span class="bar bar-2"></span>
        <span class="bar bar-3"></span>
      </div>
    </div>

    <nav class="header_center_nav" aria-label="Primary shortcuts">
      <a href="/faq" data-url="/faq/template.html" data-ajax="true">FAQ</a>
      <a href="/contact" data-url="/contact/template.html" data-ajax="true">Contact</a>
      <a href="/builder" data-url="/builder/template.html" data-ajax="true">EyeLevel</a>
    </nav>

    <div class="header_side flex align-items-center">
      <div class="site_button menu_button no-select">
        <div class="button_label_set full_bg flex align-items-center">
          <div class="button_label menu_label micro">
            <span class="full_bg">Menu</span>
            <span>Close</span>
          </div>
          <div class="menu_lines">
            <i>
              <svg width="15" height="2" viewBox="0 0 15 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.607422 0.597282C1.58002 0.773574 2.31262 0.597282 3.24991 0.597282C4.62725 0.597282 6.00459 0.597282 7.38194 0.597282C9.64506 0.597282 11.9037 0.477539 14.1421 0.477539" stroke="currentColor" stroke-width="0.793373" stroke-linecap="round"/>
              </svg>
            </i>
            <i>
              <svg width="14" height="2" viewBox="0 0 14 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.896484 1.1123H13.2711" stroke="currentColor" stroke-width="0.793373" stroke-linecap="round"/>
              </svg>
            </i>
            <i>
              <svg width="16" height="2" viewBox="0 0 16 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.34961 0.865463C3.70733 0.865463 6.07351 0.625977 8.43922 0.625977C10.8024 0.625977 13.1656 0.625977 15.5288 0.625977" stroke="currentColor" stroke-width="0.793373" stroke-linecap="round"/>
              </svg>
            </i>
          </div>
        </div>
        <i class="sb_inner">
          <svg width="134" height="53" viewBox="0 0 134 53" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.353516 2.25498H132.484M133.242 51.5927H1.17239M1.03099 50.3174V2.40678M133.354 51.5029V1.40131" stroke="black" stroke-width="0.698803" stroke-linecap="round"/>
          </svg>
          <svg class="fill" width="134" height="51" viewBox="0 0 134 51" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.402344 0.943919L132.839 0.480763L134 50.5032H0.791006L0.402344 0.943919Z" fill="#DED4C1"/>
          </svg>
        </i>
      </div>
    </div>
  </div>

  <div class="menu_wrap full_page">
    <div class="sub_nav">
      <ul class="flex align-items-center">
        <li class="_ele">
          <a href="/faq" data-url="/faq/template.html" data-ajax="true">FAQ</a>
        </li>
        <li class="_ele">
          <a href="/contact" data-url="/contact/template.html" data-ajax="true">Contact</a>
        </li>
        <li class="_ele">
          <a href="/builder" data-url="/builder/template.html" data-ajax="true">EyeLevel</a>
        </li>
      </ul>
    </div>

    <div class="menu_items full_bg">
      <nav class="full_bg">
        <li class="full_page">
          <span>
            <a href="/cmo" data-url="/cmo/template.html" data-ajax="true">
              <div class="menu_item">
                <i class="full_bg load_bg" data-src="../../images/menu_monk.png"></i>
              </div>
              <p class="medium _ele thin">Client-Side</p>
              <h5 class="_ele">CMO</h5>
            </a>
            <div class="menu_item_count _ele">
              <span>1</span>
              <div class="menu_item_line load_bg" data-src="../../images/menu_line.png"></div>
            </div>
          </span>
        </li>

        <li class="full_page">
          <span>
            <a href="/mentorship" data-url="/mentorship/template.html" data-ajax="true">
              <div class="menu_item">
                <i class="full_bg load_bg" data-src="../../images/menu_author.png"></i>
              </div>
              <p class="medium _ele thin">Selective</p>
              <h5 class="_ele">Mentor</h5>
            </a>
            <div class="menu_item_count _ele">
              <span>2</span>
              <div class="menu_item_line load_bg" data-src="../../images/menu_line.png"></div>
            </div>
          </span>
        </li>

        <li class="full_page">
          <span>
            <a href="/builder" data-url="/builder/template.html" data-ajax="true">
              <div class="menu_item">
                <i class="full_bg load_bg" data-src="../../images/menu_entrepreneur.png"></i>
              </div>
              <p class="medium _ele thin">Growth</p>
              <h5 class="_ele">Builder</h5>
            </a>
            <div class="menu_item_count _ele">
              <span>3</span>
              <div class="menu_item_line load_bg" data-src="../../images/menu_line.png"></div>
            </div>
          </span>
        </li>

        <li class="full_page">
          <span>
            <a href="/journey" data-url="/journey/template.html" data-ajax="true">
              <div class="menu_item">
                <i class="full_bg load_bg" data-src="../../images/menu_journey.png"></i>
              </div>
              <p class="medium _ele thin">Field</p>
              <h5 class="_ele">Journey</h5>
            </a>
            <div class="menu_item_count _ele">
              <span>4</span>
              <div class="menu_item_line load_bg" data-src="../../images/menu_line.png"></div>
            </div>
          </span>
        </li>
      </nav>
    </div>
    <i class="full_bg"></i>
  </div>
</header>
<div class="container full_page"></div>
`;

export const glHTML = `
<div class="full_page gl_div">
  <a href="cmo" data-url="/cmo/template.html" class="lb_set scene_a mg" data-dist="5" style="visibility:hidden">
    <div class="lb_inner full_bg">
      <i class="full_bg" data-src="../../../images/lb_bg.png"></i>
      <div class="lb_text full_bg flex align-items-center">
        <span>Explore</span>
        <strong>CMO</strong>
      </div>
    </div>
  </a>
  <div class="tip micro flex align-items-center" style="visibility:hidden">
    <div class="gl_nav flex align-items-center">
      <span id="counter">1/4</span>
      <span id="gl_progress">
        <i class="full_bg"></i>
      </span>
    </div>
    <span>Scroll to navigate</span>
  </div>
</div>
`;

export const cmoHTML = `
<div data-scroll-container id="getMeta" data-title="Akmal Rahman – Client-Side CMO">
  <div data-scroll-section>
    <i class="full_bg body_texture bg_texture load_bg_alt" data-src="../../images/paper-texture.png"></i>
    <main style="visibility:hidden">
      <div class="ak_editorial_wrap">
        <div class="ak_split_shell">
          <aside class="ak_split_rail" aria-label="Chapter index">
            <span class="ak_rail_index">01 / 04</span>
            <h2 class="ak_rail_title">Client-Side CMO</h2>
            <nav class="ak_rail_nav">
              <a href="#cmo-story" data-ak-jump="#cmo-story">Point of View</a>
              <a href="#cmo-models" data-ak-jump="#cmo-models">Engagement Models</a>
              <a href="#cmo-principles" data-ak-jump="#cmo-principles">Principles 01–04</a>
            </nav>
          </aside>

          <div class="ak_split_main">
            <div id="cmo-story">
              <div class="ak_kicker">Chapter 01 / 04 · Fractional Leadership</div>
              <h1 class="ak_display">Senior marketing leadership without the full-time hire.</h1>
              <p class="ak_lead">
                I've been the client who hired agencies and got let down. Then I built the one I always wished I could hire. Now I run it — and sometimes, I become yours.
              </p>

              <blockquote class="ak_quote">
                “Most agencies talk at clients. I think the job is to think with them.”
              </blockquote>
            </div>

            <div id="cmo-models" class="ak_section_head">
              <h2>Engagement Models</h2>
              <span class="ak_kicker" style="margin:0;">02 Tracks</span>
            </div>
            <div class="ak_grid_2">
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-copper);">Model 01</span>
                <h3>Fractional CMO</h3>
                <p>Own strategy, set the quarterly roadmap, and manage your in-house team — giving founders senior strategic leadership without full-time executive overhead.</p>
              </div>
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-copper);">Model 02</span>
                <h3>CMO + EyeLevel Studio</h3>
                <p>Strategy + full execution team under one roof, owned by one person. Brand, performance, content, and web shipping together.</p>
              </div>
            </div>

            <div id="cmo-principles" class="ak_section_head">
              <h2>Operating Principles</h2>
              <span class="ak_kicker" style="margin:0;">01 — 04</span>
            </div>
            <div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">Principle 01</span>
                <div class="ak_row_body">
                  <h3>Strategy that fits your stage</h3>
                  <p>No bloated enterprise playbooks forced onto lean teams. Every channel matches where your revenue actually is.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">Principle 02</span>
                <div class="ak_row_body">
                  <h3>Execution your team can run</h3>
                  <p>Briefs, workflows, and operating cadences built so your internal team grows stronger rather than dependent.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">Principle 03</span>
                <div class="ak_row_body">
                  <h3>Honest pushback before you spend</h3>
                  <p>If a campaign, retainer, or channel is premature, you hear it before the budget leaves the account.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">Principle 04</span>
                <div class="ak_row_body">
                  <h3>One point of accountability</h3>
                  <p>No finger-pointing between creative, media, and sales. One strategic owner accountable to business outcomes.</p>
                </div>
              </div>
            </div>

            <div class="ak_back_bar">
              <a href="/contact" data-url="/contact/template.html" data-ajax="true" class="ak_btn_submit">
                Book a 30-min strategy call · No decks →
              </a>
              <a href="/mentorship" data-url="/mentorship/template.html" data-ajax="true" class="ak_btn_submit">
                Next: Selective Mentor →
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
`;

export const mentorshipHTML = `
<div data-scroll-container id="getMeta" data-title="Akmal Rahman – Selective Mentor">
  <div data-scroll-section>
    <main style="visibility:hidden">
      <div class="ak_editorial_wrap ak_editorial_wrap--dark">
        <div class="ak_split_shell">
          <aside class="ak_split_rail" aria-label="Chapter index">
            <span class="ak_rail_index">02 / 04</span>
            <h2 class="ak_rail_title">Selective Mentor</h2>
            <nav class="ak_rail_nav">
              <a href="#mentor-overview" data-ak-jump="#mentor-overview">Overview</a>
              <a href="#mentor-tracks" data-ak-jump="#mentor-tracks">1:1 Tracks</a>
              <a href="#mentor-apply" data-ak-jump="#mentor-apply">Apply (4 Seats)</a>
            </nav>
          </aside>

          <div class="ak_split_main">
            <div id="mentor-overview">
              <div class="ak_kicker">
                <span>Chapter 02 / 04 · Selective Mentor</span>
                <span class="ak_badge">Limited 4 Seats / Month</span>
              </div>
              <h1 class="ak_display">Build the marketing instinct before you burn the budget.</h1>
              <p class="ak_lead">
                Separate from EyeLevel agency retainers, I open four 1:1 mentorship seats each month for founders and emerging marketing leaders who want direct, unvarnished practitioner feedback.
              </p>
            </div>

            <div id="mentor-tracks" class="ak_section_head">
              <h2>Mentorship Tracks</h2>
              <span class="ak_kicker" style="margin:0;">1:1 Advisory</span>
            </div>
            <div class="ak_grid_2">
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-terracotta);">Track 01 · Intensive</span>
                <h3>Founder GTM Teardown (1:1 Intensive)</h3>
                <p>For early-stage founders fixing positioning, agency briefs, and first growth loops before committing serious capital.</p>
              </div>
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-terracotta);">Track 02 · Monthly</span>
                <h3>Marketer-to-CMO Leadership (Monthly)</h3>
                <p>For mid-to-senior marketers stepping up from execution into Head of Marketing / CMO leadership.</p>
              </div>
            </div>

            <div id="mentor-apply" class="ak_form_box">
              <div class="ak_kicker" style="color:var(--ak-terracotta);">Application · Kept Distinct From B2B Agency Calls</div>
              <h2>Apply for Mentorship</h2>
              <p style="color:rgba(235, 229, 222, 0.76);margin-bottom:24px;max-width:56ch;">
                Reviewed personally. 4 seats per month. No decks required.
              </p>

              <form id="ak-mentorship-form" class="ak_form" novalidate>
                <div class="ak_field">
                  <label for="mentor-name">Name &amp; Role</label>
                  <input id="mentor-name" name="name" type="text" placeholder="e.g. Karthik Rao, Founder" required />
                </div>
                <div class="ak_field">
                  <label for="mentor-bottleneck">Biggest Marketing Bottleneck</label>
                  <textarea id="mentor-bottleneck" name="bottleneck" rows="3" placeholder="Positioning, agency briefs, first growth loop, or stepping up to CMO..." required></textarea>
                </div>
                <div class="ak_field">
                  <label for="mentor-url">LinkedIn / Company URL</label>
                  <input id="mentor-url" name="url" type="url" placeholder="https://linkedin.com/in/..." required />
                </div>
                <div>
                  <button type="submit" class="ak_btn_submit">Apply for Mentorship →</button>
                </div>
                <div id="ak-mentorship-feedback" class="ak_form_feedback" hidden></div>
              </form>
            </div>

            <div class="ak_back_bar">
              <a href="/cmo" data-url="/cmo/template.html" data-ajax="true" class="ak_btn_submit">
                ← Client-Side CMO
              </a>
              <a href="/builder" data-url="/builder/template.html" data-ajax="true" class="ak_btn_submit">
                Next: Growth Builder →
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
`;

export const builderHTML = `
<div data-scroll-container id="getMeta" data-title="Akmal Rahman – Growth Builder">
  <div data-scroll-section>
    <i class="full_bg body_texture bg_texture load_bg_alt" data-src="../../images/paper-texture.png"></i>
    <main style="visibility:hidden">
      <div class="ak_editorial_wrap">
        <div class="ak_split_shell">
          <aside class="ak_split_rail" aria-label="Chapter index">
            <span class="ak_rail_index">03 / 04</span>
            <h2 class="ak_rail_title">Growth Builder</h2>
            <nav class="ak_rail_nav">
              <a href="#builder-proof" data-ak-jump="#builder-proof">Proof Metrics</a>
              <a href="#builder-fit" data-ak-jump="#builder-fit">Who I Work With</a>
              <a href="#builder-studio" data-ak-jump="#builder-studio">EyeLevel &amp; Sectors</a>
            </nav>
          </aside>

          <div class="ak_split_main">
            <div>
              <div class="ak_kicker">Chapter 03 / 04 · EyeLevel &amp; Proof</div>
              <h1 class="ak_display">EyeLevel Growth Studio &amp; practitioner proof.</h1>
              <p class="ak_lead">
                Built for founders who are done with execution-without-strategy agencies and want marketing run as a core business function.
              </p>
            </div>

            <div id="builder-proof" class="ak_section_head">
              <h2>Proof Metrics</h2>
              <span class="ak_kicker" style="margin:0;">Track Record</span>
            </div>
            <div class="ak_proof_strip">
              <div class="ak_proof_cell">
                <span class="ak_metric_val">12</span>
                <h3>Companies built for</h3>
                <p>Across 7+ industries</p>
              </div>
              <div class="ak_proof_cell">
                <span class="ak_metric_val">120,000+</span>
                <h3>Leads generated</h3>
                <p>Full-funnel acquisition</p>
              </div>
              <div class="ak_proof_cell">
                <span class="ak_metric_val">15</span>
                <h3>Retainer clients</h3>
                <p>Across 3 cities</p>
              </div>
              <div class="ak_proof_cell">
                <span class="ak_metric_val">70%</span>
                <h3>Referral rate</h3>
                <p>Over the last 2 years</p>
              </div>
            </div>

            <div id="builder-fit" class="ak_section_head">
              <h2>Who I Work With</h2>
              <span class="ak_kicker" style="margin:0;">Client Fit</span>
            </div>
            <div class="ak_grid_3">
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-copper);">01</span>
                <h3>Founders handing off marketing</h3>
                <p>Founders ready to move marketing off intuition into a structured, accountable growth engine.</p>
              </div>
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-copper);">02</span>
                <h3>Teams tired of execution-only agencies</h3>
                <p>Companies burnt by deliverables—posts, ads, decks—disconnected from positioning and pipeline.</p>
              </div>
              <div class="ak_plate">
                <span class="ak_kicker" style="margin:0;color:var(--ak-copper);">03</span>
                <h3>Growth-phase businesses</h3>
                <p>Organizations making marketing a core revenue function across brand, demand, and retention.</p>
              </div>
            </div>

            <div id="builder-studio" class="ak_section_head">
              <h2>EyeLevel Studio &amp; Proven Industries</h2>
              <span class="ak_kicker" style="margin:0;">06 Verticals</span>
            </div>
            <div class="ak_showcase_grid">
              <div class="ak_showcase_card ak_showcase_card--lead">
                <span class="ak_row_meta">Studio Model</span>
                <div>
                  <h3>EyeLevel Growth Studio</h3>
                  <p>Chennai-headquartered full-stack growth studio pairing Fractional CMO direction with brand, performance, content, and web execution.</p>
                </div>
              </div>
              <div class="ak_showcase_card">
                <span class="ak_row_meta">Sector 01</span>
                <div>
                  <h3>Real Estate</h3>
                  <p>Integrated townships, residential launches, and qualified site-visit pipelines.</p>
                </div>
              </div>
              <div class="ak_showcase_card">
                <span class="ak_row_meta">Sector 02</span>
                <div>
                  <h3>Healthcare</h3>
                  <p>Specialty clinics, patient acquisition funnels, and regional trust building.</p>
                </div>
              </div>
              <div class="ak_showcase_card">
                <span class="ak_row_meta">Sector 03</span>
                <div>
                  <h3>IT &amp; SaaS</h3>
                  <p>B2B positioning, founder-led demand generation, and enterprise sales enablement.</p>
                </div>
              </div>
              <div class="ak_showcase_card">
                <span class="ak_row_meta">Sector 04</span>
                <div>
                  <h3>Automotive</h3>
                  <p>Dealer-network campaigns, launch GTM, and high-intent test-drive funnels.</p>
                </div>
              </div>
              <div class="ak_showcase_card">
                <span class="ak_row_meta">Sector 05</span>
                <div>
                  <h3>Manufacturing &amp; B2B</h3>
                  <p>Industrial brand architecture, channel partner comms, and inbound lead engines.</p>
                </div>
              </div>
            </div>

            <div class="ak_back_bar">
              <a href="/contact" data-url="/contact/template.html" data-ajax="true" class="ak_btn_submit">
                Book a 30-Min CMO Call →
              </a>
              <a href="/journey" data-url="/journey/template.html" data-ajax="true" class="ak_btn_submit">
                Next: Field Journey →
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
`;

export const journeyHTML = `
<div data-scroll-container id="getMeta" data-title="Akmal Rahman – Field Journey &amp; Writing">
  <div data-scroll-section>
    <i class="full_bg body_texture bg_texture load_bg_alt" data-src="../../images/paper-texture.png"></i>
    <main style="visibility:hidden">
      <div class="ak_editorial_wrap">
        <div class="ak_split_shell">
          <aside class="ak_split_rail" aria-label="Chapter index">
            <span class="ak_rail_index">04 / 04</span>
            <h2 class="ak_rail_title">Field Journey</h2>
            <nav class="ak_rail_nav">
              <a href="#journey-timeline" data-ak-jump="#journey-timeline">Career Timeline</a>
              <a href="#journey-education" data-ak-jump="#journey-education">Education</a>
              <a href="#writing" data-ak-jump="#writing">Editorial Writing</a>
            </nav>
          </aside>

          <div class="ak_split_main">
            <div>
              <div class="ak_kicker">Chapter 04 / 04 · Career &amp; Writing</div>
              <h1 class="ak_display">Twelve years inside the rooms where growth decisions get made.</h1>
              <p class="ak_lead">
                From corporate communications across dealer networks to leading multi-country marketing across India, the UK, and the US — before founding EyeLevel Growth Studio.
              </p>
            </div>

            <div id="journey-timeline" class="ak_section_head">
              <h2>Career Timeline · 2012 → Present</h2>
              <span class="ak_kicker" style="margin:0;">Experience</span>
            </div>
            <div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">2025 — Now</span>
                <div class="ak_row_body">
                  <h3>EyeLevel Growth Studio · Co-Founder</h3>
                  <p>Fractional CMO practice &amp; full-stack growth studio in Chennai.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">2022 — 2025</span>
                <div class="ak_row_body">
                  <h3>Kido · Head of Global Marketing (UK, US, India)</h3>
                  <p>Led multi-country brand and acquisition across three continents.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">2018 — 2022</span>
                <div class="ak_row_body">
                  <h3>FreshToHome · Head of Marketing Operations</h3>
                  <p>Full-funnel growth, CRM, and city-by-city GTM execution at consumer scale.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">2018</span>
                <div class="ak_row_body">
                  <h3>Express Infrastructure · AGM — Marketing Communications</h3>
                  <p>Chennai mall footfall, retail campaigns, and commercial revenue growth.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">2016 — 2018</span>
                <div class="ak_row_body">
                  <h3>SPR Construction · Senior Manager — Marketing</h3>
                  <p>Spearheaded marketing for a ₹500 Cr integrated township.</p>
                </div>
              </div>
              <div class="ak_editorial_row">
                <span class="ak_row_meta">2012 — 2015</span>
                <div class="ak_row_body">
                  <h3>Schwing Stetter India · Corporate Communications Executive</h3>
                  <p>Managed corporate communications across 30+ dealer partners.</p>
                </div>
              </div>
            </div>

            <div id="journey-education" class="ak_section_head">
              <h2>Education</h2>
              <span class="ak_kicker" style="margin:0;">Academic</span>
            </div>
            <div class="ak_grid_2">
              <div class="ak_plate">
                <span class="ak_row_meta">Postgraduate</span>
                <h3>M.Sc. Electronic Media</h3>
                <p>University of Madras</p>
              </div>
              <div class="ak_plate">
                <span class="ak_row_meta">Undergraduate</span>
                <h3>B.Sc. Visual Communication</h3>
                <p>The New College, Chennai</p>
              </div>
            </div>

            <div id="writing" class="ak_section_head">
              <h2>Editorial Writing Index</h2>
              <span class="ak_kicker" style="margin:0;">05 Essays</span>
            </div>
            <div>
              <a href="https://medium.com/@akmalrahman" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_essay_row">
                <span class="ak_row_meta">01 · Medium · 9 min</span>
                <span class="ak_essay_title">The Mamdani Method: What Every Founder Can Steal From the Most Effective Digital Communicator in Modern Politics</span>
                <span class="ak_essay_arrow">Read ↗</span>
              </a>
              <a href="https://medium.com/@akmalrahman" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_essay_row">
                <span class="ak_row_meta">02 · Medium · 4 min</span>
                <span class="ak_essay_title">What Agencies Don't Tell You When They Pitch to You</span>
                <span class="ak_essay_arrow">Read ↗</span>
              </a>
              <a href="https://www.linkedin.com/in/akmalrahman/" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_essay_row">
                <span class="ak_row_meta">03 · LinkedIn</span>
                <span class="ak_essay_title">Marketing isn't a department. It's a disposition.</span>
                <span class="ak_essay_arrow">Read ↗</span>
              </a>
              <a href="https://www.linkedin.com/in/akmalrahman/" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_essay_row">
                <span class="ak_row_meta">04 · LinkedIn</span>
                <span class="ak_essay_title">The AI tools that actually saved hours — and the ones that just looked good in demos</span>
                <span class="ak_essay_arrow">Read ↗</span>
              </a>
              <a href="https://www.linkedin.com/in/akmalrahman/" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_essay_row">
                <span class="ak_row_meta">05 · LinkedIn</span>
                <span class="ak_essay_title">Why every agency brief you've ever written has probably missed the point</span>
                <span class="ak_essay_arrow">Read ↗</span>
              </a>
            </div>

            <div class="ak_back_bar">
              <a href="/" data-url="/" data-ajax="true" class="ak_btn_submit">
                ← Back to Chapters
              </a>
              <a href="/contact" data-url="/contact/template.html" data-ajax="true" class="ak_btn_submit">
                Book a Call / Apply →
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
`;

export const contactHTML = `
<div data-scroll-container id="getMeta" data-title="Akmal Rahman – Contact &amp; Booking">
  <div data-scroll-section>
    <i class="full_bg body_texture bg_texture load_bg_alt" data-src="../../images/paper-texture.png"></i>
    <main style="visibility:hidden">
      <div class="ak_editorial_wrap">
        <div class="ak_split_shell">
          <aside class="ak_split_rail" aria-label="Contact index">
            <span class="ak_rail_index">Direct</span>
            <h2 class="ak_rail_title">Chennai, India · IST</h2>
            <nav class="ak_rail_nav">
              <a href="#contact-booking" data-ak-jump="#contact-booking">Book or Apply</a>
              <a href="#contact-direct" data-ak-jump="#contact-direct">Direct Channels</a>
            </nav>
          </aside>

          <div class="ak_split_main">
            <div>
              <div class="ak_kicker">Chennai, India · IST</div>
              <h1 class="ak_display">Start a direct conversation.</h1>
              <p class="ak_lead">
                Choose the track that matches what you need: a 30-minute Fractional CMO conversation with zero pitch decks, or an application for one of four monthly mentorship seats.
              </p>
            </div>

            <div id="contact-booking" style="margin-top:44px;">
              <div class="ak_tabs" role="tablist">
                <button type="button" class="ak_tab_btn is-active" data-ak-tab="cmo">Book 30-Min CMO Call · No Decks</button>
                <button type="button" class="ak_tab_btn" data-ak-tab="mentorship">Apply for Mentorship</button>
              </div>
            </div>

            <div class="ak_grid_2" style="align-items:start;">
              <div class="ak_form_box" style="margin-top:0;">
                <div id="ak-panel-cmo">
                  <div class="ak_kicker" id="ak-cmo-step-tag" style="color:var(--ak-copper);">Step 01 / 02 · Details</div>
                  <form id="ak-cmo-form" class="ak_form" novalidate>
                    <div id="ak-cmo-step-1" class="ak_form">
                      <div class="ak_field">
                        <label for="cmo-name">Name &amp; Role</label>
                        <input id="cmo-name" type="text" placeholder="e.g. Rohan Mehta, Founder" required />
                      </div>
                      <div class="ak_field">
                        <label for="cmo-company">Company</label>
                        <input id="cmo-company" type="text" placeholder="Company &amp; URL" required />
                      </div>
                      <div class="ak_field">
                        <label for="cmo-email">Work Email</label>
                        <input id="cmo-email" type="email" placeholder="you@company.com" required />
                      </div>
                      <div>
                        <button type="button" id="ak-cmo-next" class="ak_btn_submit">Continue to Schedule →</button>
                      </div>
                    </div>

                    <div id="ak-cmo-step-2" class="ak_form" style="display:none;">
                      <div class="ak_field">
                        <label for="cmo-window">Preferred Window (IST)</label>
                        <select id="cmo-window">
                          <option>Morning (10:00 AM – 12:30 PM IST)</option>
                          <option>Afternoon (2:30 PM – 5:00 PM IST)</option>
                          <option>Evening (5:30 PM – 7:00 PM IST)</option>
                        </select>
                      </div>
                      <div class="ak_field">
                        <label for="cmo-day">Preferred Day</label>
                        <input id="cmo-day" type="text" placeholder="e.g. This Thursday" required />
                      </div>
                      <div style="display:flex;gap:12px;flex-wrap:wrap;">
                        <button type="button" id="ak-cmo-back" class="ak_btn_submit">← Back</button>
                        <button type="submit" class="ak_btn_submit">Confirm 30-Min Call →</button>
                      </div>
                    </div>
                    <div id="ak-cmo-feedback" class="ak_form_feedback" hidden></div>
                  </form>
                </div>

                <div id="ak-panel-mentorship" style="display:none;">
                  <div class="ak_kicker" style="color:var(--ak-copper);">4 Seats / Month · Direct Review</div>
                  <form id="ak-contact-mentorship-form" class="ak_form" novalidate>
                    <div class="ak_field">
                      <label for="cm-name">Name &amp; Role</label>
                      <input id="cm-name" type="text" placeholder="e.g. Priya Nair, Marketing Lead" required />
                    </div>
                    <div class="ak_field">
                      <label for="cm-bottleneck">Biggest Marketing Bottleneck</label>
                      <textarea id="cm-bottleneck" rows="3" placeholder="What are you trying to solve right now?" required></textarea>
                    </div>
                    <div class="ak_field">
                      <label for="cm-url">LinkedIn / Company URL</label>
                      <input id="cm-url" type="url" placeholder="https://linkedin.com/in/..." required />
                    </div>
                    <div>
                      <button type="submit" class="ak_btn_submit">Apply for Mentorship →</button>
                    </div>
                    <div id="ak-contact-mentor-feedback" class="ak_form_feedback" hidden></div>
                  </form>
                </div>
              </div>

              <div id="contact-direct" class="ak_plate" style="gap:18px;">
                <span class="ak_row_meta">Direct Contact</span>
                <h3>Reach Akmal Directly</h3>
                <p>Chennai, India · IST</p>
                <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px;margin-top:4px;">
                  <a href="mailto:akmal@eyelevelstudio.in" data-ajax="false" class="ak_contact_email_link">akmal@eyelevelstudio.in</a>
                  <button type="button" id="ak-copy-email" class="ak_btn_submit" style="padding:9px 16px;">Copy Email</button>
                </div>
                <p style="margin-top:4px;"><a href="tel:+919789099499" data-ajax="false" style="font-weight:600;">+91 97890 99499</a></p>
                <div class="ak_pills" style="margin-top:8px;">
                  <a href="https://www.linkedin.com/in/akmalrahman/" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_pill">LinkedIn ↗</a>
                  <a href="https://medium.com/@akmalrahman" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_pill">Medium ↗</a>
                  <a href="https://eyelevelstudio.in/" target="_blank" rel="noopener noreferrer" data-ajax="false" class="ak_pill">EyeLevel Growth Studio ↗</a>
                </div>
              </div>
            </div>

            <div class="ak_back_bar">
              <a href="/" data-url="/" data-ajax="true" class="ak_btn_submit">← Back to Chapters</a>
              <a href="/faq" data-url="/faq/template.html" data-ajax="true" class="ak_btn_submit">Read FAQs →</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
`;

export const faqHTML = `
<i class="full_bg body_texture bg_texture load_bg_alt" data-src="../../images/paper-texture.png" style="position:fixed"></i>
<div data-scroll-container id="getMeta" data-title="Akmal Rahman – FAQ">
  <div data-scroll-section>
    <main style="visibility:hidden">
      <div class="ak_editorial_wrap">
        <div class="ak_split_shell">
          <aside class="ak_split_rail" aria-label="FAQ index">
            <span class="ak_rail_index">FAQ</span>
            <h2 class="ak_rail_title">Questions &amp; Answers</h2>
            <p style="font-size:14px;line-height:1.55;color:var(--ak-ink-soft);">
              Clear expectations before you book a 30-minute call or apply for mentorship.
            </p>
            <div style="margin-top:8px;">
              <a href="/contact" data-url="/contact/template.html" data-ajax="true" class="ak_btn_submit" style="padding:11px 18px;">
                Contact Me →
              </a>
            </div>
          </aside>

          <div class="ak_split_main">
            <div>
              <div class="ak_kicker">Frequently Asked Questions</div>
              <h1 class="ak_display">Clear answers before we get on a call.</h1>
              <p class="ak_lead">
                How Fractional CMO engagements, EyeLevel Growth Studio retainers, and Selective Mentorship work in practice.
              </p>
            </div>

            <div class="faq_wrap" style="margin-top:44px;">
              <div class="faq_box">
                <div class="faq_head flex align-items-center">
                  <p>Fractional CMO vs. hiring a full-time CMO — how do I decide?</p>
                  <div class="fluid_btn faq_arrow">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="19" cy="18.5625" r="18" fill="#C6BBA6"/>
                      <path d="M19 11V26M19 26L14 21M19 26L24 21" stroke="#141210" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="faq_body">
                  <p>Hire full-time when you already have a proven growth engine, multiple channel leads, and the budget for senior executive compensation plus team overhead. Bring in a Fractional CMO when you need senior strategic ownership—positioning, GTM roadmap, agency/team accountability, and unit economics—without committing to a full-time executive hire too early.</p>
                </div>
              </div>

              <div class="faq_box">
                <div class="faq_head flex align-items-center">
                  <p>What is the difference between Fractional CMO and CMO + EyeLevel Studio?</p>
                  <div class="fluid_btn faq_arrow">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="19" cy="18.5625" r="18" fill="#C6BBA6"/>
                      <path d="M19 11V26M19 26L14 21M19 26L24 21" stroke="#141210" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="faq_body">
                  <p>In the Fractional CMO model, I own your marketing strategy, set the quarterly roadmap, and manage your existing in-house team or vendors. In CMO + EyeLevel Studio, you get my strategic ownership paired with EyeLevel's full execution team—brand, performance, content, and web—shipping under one roof with one point of accountability.</p>
                </div>
              </div>

              <div class="faq_box">
                <div class="faq_head flex align-items-center">
                  <p>What actually happens on the 30-minute no-deck call?</p>
                  <div class="fluid_btn faq_arrow">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="19" cy="18.5625" r="18" fill="#C6BBA6"/>
                      <path d="M19 11V26M19 26L14 21M19 26L24 21" stroke="#141210" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="faq_body">
                  <p>No pitch slides and no sales theater. We look directly at where your business is today, what is leaking in your funnel or positioning, and whether a Fractional CMO, EyeLevel Studio, or simply fixing two internal hires is the right next move. If I'm not the right fit, I'll tell you on the call.</p>
                </div>
              </div>

              <div class="faq_box">
                <div class="faq_head flex align-items-center">
                  <p>Who qualifies for Selective Mentorship (4 seats/month)?</p>
                  <div class="fluid_btn faq_arrow">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="19" cy="18.5625" r="18" fill="#C6BBA6"/>
                      <path d="M19 11V26M19 26L14 21M19 26L24 21" stroke="#141210" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="faq_body">
                  <p>Selective Mentorship is strictly separate from agency retainers. Track 01 (Founder GTM Teardown) is for early-stage founders fixing positioning, agency briefs, and first growth loops. Track 02 (Marketer-to-CMO Leadership) is for mid-to-senior marketers stepping up from execution into Head of Marketing or CMO ownership.</p>
                </div>
              </div>

              <div class="faq_box">
                <div class="faq_head flex align-items-center">
                  <p>What does a typical engagement cadence look like?</p>
                  <div class="fluid_btn faq_arrow">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="19" cy="18.5625" r="18" fill="#C6BBA6"/>
                      <path d="M19 11V26M19 26L14 21M19 26L24 21" stroke="#141210" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="faq_body">
                  <p>Month one focuses on audit, positioning clarity, funnel instrumentation, and 90-day prioritization. From month two onward, we run weekly leadership check-ins, active campaign and team reviews, and monthly board-level reporting—structured so your internal team builds lasting capability.</p>
                </div>
              </div>

              <div class="faq_box">
                <div class="faq_head flex align-items-center">
                  <p>Which industries have you worked across?</p>
                  <div class="fluid_btn faq_arrow">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="19" cy="18.5625" r="18" fill="#C6BBA6"/>
                      <path d="M19 11V26M19 26L14 21M19 26L24 21" stroke="#141210" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="faq_body">
                  <p>Over 12 companies across 7+ industries—with deep practitioner proof in Real Estate, Healthcare, IT &amp; SaaS, Automotive, and Manufacturing &amp; B2B, plus global consumer and education brands (FreshToHome, Kido) across India, the UK, and the US.</p>
                </div>
              </div>
            </div>

            <div class="ak_back_bar">
              <a href="/contact" data-url="/contact/template.html" data-ajax="true" class="ak_btn_submit">Book a 30-Min CMO Call →</a>
              <a href="/" data-url="/" data-ajax="true" class="ak_btn_submit">← Back to Chapters</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>
`;
