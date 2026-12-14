// All human-readable copy, EN + JA. Rendered statically (EN) at build time and
// swapped at runtime by src/scripts/app.ts. Data drawn from public reporting on
// php2shell (CVE-2026-109618 / CVE-2026-109619); see README for sources.

export type Lang = 'en' | 'ja';

export const content: Record<Lang, Record<string, any>> = {
  en: {
    _label: '日本語',
    badge: 'ZERO-DAY · AWARENESS',
    crit: 'CVSS v4.0 9.2 · CRITICAL',
    h1: 'One plain POST,<br>and PHP is <span class="g">theirs</span>.',
    sub: 'No upload form. No login. PHP’s own advisories confirm unauthenticated code execution over ordinary HTTP on <span class="hot">Apache mod_php</span>. On PHP-FPM it was shown through the CVE-2026-109619 session path, and CVE-2026-109618 is rated susceptible there from source analysis. That is php2shell. This page exists so you patch before it reaches you.',
    statusHead: 'patch status · fixed 2026-10-21 · CISA KEV 2026-10-26 · follow-up 2026-11-19',
    stats: [
      ['9.2', 'CVSS v4.0', ''],
      ['unauth', 'no login required', ''],
      ['PHP 5.4+', 'claimed impact', 'cool'],
      ['KEV', 'CISA: exploited in the wild', 'cool'],
    ],
    preBig: 'T− {t} to patch',
    preNote:
      'PHP ships an out-of-cycle security release at <b>14:00 UTC, 2026-10-21</b> for 8.2 / 8.3 / 8.4 / 8.5. Have your update staged now. The gap between patch and weaponisation is expected to be tiny.',
    postBig: 'PATCH IS LIVE · UPDATE NOW',
    postNote:
      'Fixed in 8.5.12 / 8.4.27 / 8.3.36 / 8.2.35 (2026-10-21). CISA added both CVEs to its <b>Known Exploited Vulnerabilities</b> catalog on 2026-10-26: this is being exploited in the wild. The 2026-11-19 releases <b>8.5.13 / 8.4.28 / 8.3.37 / 8.2.36</b> (and 8.6.0) close an incomplete fix for CVE-2026-109619, so go straight to those.',
    liveTag: 'live',

    lineageK: 'Lineage',
    lineage: [
      ['Heartbleed', '2014'],
      ['Shellshock', '2014'],
      ['Log4Shell', '2021'],
      ['php2shell', '2026'],
    ],

    pmKicker: 'QUOTED POST',
    pmTitle: 'Even the Prime Minister told you to patch tonight.',
    pmBody:
      'An urgent request for tonight.<br><br>PHP’s security team has issued an advisory about two critical vulnerabilities in PHP, which is used by a great many websites.<br><br>Please check whether your public sites use PHP, and prepare to apply the fix released tonight at 23:00 JST as quickly as possible.<br><br>If applying it promptly is difficult, temporarily taking the site offline is one effective way to reduce risk.<br><br>Our national cyber office is posting related information on its X account too, so please refer to that as well.',
    pmAttrib:
      'Quoted from Prime Minister Sanae Takaichi (@takaichi_sanae) on X, posted shortly before 22:00 JST on 2026-10-21. English translation of the Japanese original.',
    pmViewOn: 'Original post on X',
    pmQuip:
      'When the head of government announces your maintenance window, “I’ll get to it after lunch” stops being a plan. <b>23:00 JST = 14:00 UTC</b>, the same clock ticking at the top of this page.',

    nmWhy: "Why it's different",
    whyH: '“We’re not affected” doesn’t hold here.',
    whyLead:
      'An ordinary web shell is the story of one vulnerable app getting one file dropped in it. php2shell is different. The flaw is reported to live in <b>PHP itself</b>, with no special feature and no risky setting required. If your site runs PHP, you’re in scope.',
    why: [
      [
        '01 · core flaw',
        'Not a plugin. PHP itself.',
        'It isn’t a bug in some WordPress plugin or one framework. It’s reported in the PHP interpreter, so it <b>doesn’t care what your site is built with</b>.',
      ],
      [
        '02 · default on',
        'No special setup needed',
        'The demonstrated path for CVE-2026-109619, <code>session.upload_progress</code>, has been <b>on by default since PHP 5.4</b>. Nobody has to misconfigure anything for it to apply.',
      ],
      [
        '03 · unauthenticated',
        'No login, no upload field',
        'Even a site with no upload feature can be reached by <b>a POST to any PHP endpoint</b>. “We blocked uploads” does not save you.',
      ],
      [
        '04 · whole ecosystem',
        'Shown across major CMS and frameworks',
        'Leaked footage reportedly showed it working on WordPress, Drupal, Joomla, Magento, Laravel, Symfony, MediaWiki, phpBB and WHMCS.',
      ],
    ],

    nmHow: 'How it works',
    howH: 'In plain terms. No recipe.',
    howLead:
      'You don’t need exploit details to grasp why this is bad. Here is the shape of it, at a level that informs defenders without handing anyone a weapon.',
    howCaution:
      'Mechanism below is high-level, based on PHP’s own advisories (GHSA-w8hw-w9fx-j79w, GHSA-6wmf-4rv5-p3rp). They are two separate bugs. No reproduction steps are shown here.',
    how: [
      [
        'Reached through',
        'Ordinary requests, default config',
        'No login and no special feature. For CVE-2026-109619 the demonstrated route is PHP’s built-in upload-progress tracking, which is on by default, so an ordinary POST can reach it.',
        'entry',
      ],
      [
        'The bug class',
        'Two memory-safety flaws',
        'CVE-2026-109618: an out-of-memory bailout fires while request memory is only half set up, and shutdown cleanup then touches the broken memory. CVE-2026-109619: a long-lived worker keeps internal state pointing at memory freed by an earlier failed request (use-after-free). Both can be steered into running attacker code.',
        'defect',
      ],
      [
        'The payoff',
        'Code execution as the web user',
        'The end result is remote code execution: commands run as the PHP / web-server process. From there: read secrets and DB credentials, pivot inward, drop a persistent shell.',
        'impact',
      ],
    ],

    nmSeq: 'Attack sequence',
    seqH: 'What an intrusion actually looks like.',
    seqLead:
      'From the attacker’s side, it’s a routine. Watch the stages they walk through, and what you lose at each one. This is the consequence, not a how-to.',
    seqDamage: 'what you lose',
    attackSeq: [
      [
        'Recon',
        'You’re found by a scanner, not a person',
        'Attackers mass-scan the internet for servers in the vulnerable PHP range. Nobody singled you out; your address simply matched.',
        'Targeted automatically, at internet scale.',
      ],
      [
        'Break in',
        'One ordinary request, no alarm',
        'A single normal-looking POST reaches the core flaw. No login, no upload form, and little that reads as “an attack” in your app logs.',
        'Code now runs on your box as the web user.',
      ],
      [
        'Grip',
        'Your server starts taking their commands',
        'With code execution, the machine answers to them. They read your application source, its configuration and its environment.',
        'Source, config and secrets exposed.',
      ],
      [
        'Loot',
        'Secrets walk out the door',
        'Database credentials, API keys, session secrets and customer records are collected and quietly sent out.',
        'Data breach. Credentials stolen.',
      ],
      [
        'Pivot',
        'The blast spreads inward',
        'Stolen credentials and internal reach let them move to the database, internal services and neighbouring hosts, their traffic dressed as normal web requests.',
        'The breach spreads past the web server.',
      ],
      [
        'Persist',
        'They stay, even after you patch',
        'A hidden backdoor is left behind, and ransomware may be staged. Closing the hole does not evict someone already inside.',
        'Lingering access, ransom, downtime.',
      ],
    ],

    seqPlay: 'Play the attack',
    seqReplay: 'Replay',
    seqThreat: 'threat',
    seqIllus: 'illustrative replay · not real data',
    seqNodes: {
      attacker: 'Attacker',
      edge: 'Edge / WAF',
      web: 'Your PHP server',
      db: 'Database',
      internal: 'Internal network',
    },
    attackTerm: [
      [
        '$ mass-scan 0.0.0.0/0 :80,443',
        '[+] N,NNN,NNN PHP hosts fingerprinted',
        '[>] target.example.com → PHP 8.3 · in range',
      ],
      [
        '[*] one ordinary POST → /any.php',
        '[+] 200 OK · no auth, nothing in the app log',
        '[+] code execution as www-data',
      ],
      ['$ id → uid=33(www-data)', '$ cat config.php', '[+] DB_PASS and API keys captured'],
      ['[*] dumping users …', '[+] NNN,NNN records exfiltrated', '[+] NN live API keys taken'],
      [
        '$ mysql -h db-internal …',
        '[+] pivoted into 10.0.0.0/24',
        '[+] N internal hosts reachable',
      ],
      ['[*] planting backdoor …', '[+] persistence established', '[!] ransomware staged'],
    ],

    nmExp: 'Exposure check',
    expH: 'Are you exposed?',
    expLead:
      'Pick your situation. This is a quick orientation, not a scan. When in doubt, assume exposed and patch.',
    expQ1: 'Your PHP branch',
    expQ2: 'WAF / Cloudflare filtering multipart POST?',
    verOpts: [
      ['8.6', '8.6'],
      ['8.5', '8.5'],
      ['8.4', '8.4'],
      ['8.3', '8.3'],
      ['8.2', '8.2'],
      ['8.1 or older', 'eol'],
      ['not sure', 'unknown'],
    ],
    wafOpts: [
      ['yes', 'yes'],
      ['no', 'no'],
      ['not sure', 'unknown'],
    ],
    levelLabels: { crit: 'CRITICAL', high: 'HIGH', guard: 'SHIELDED' },
    verdicts: {
      eol: [
        'crit',
        'Critical, and no patch is coming',
        'Your branch is end-of-life. PHP shipped fixes only for 8.2 to 8.5 (8.6 was released with them). Some vendors (Ubuntu ESM, AlmaLinux, commercial LTS) backport it, but that is a stopgap, and a WAF rule only buys time.',
        'Install your vendor’s fixed package if there is one, then upgrade to 8.3+ (8.2 goes EOL on 2026-12-31).',
      ],
      supportedPre: [
        'high',
        'High. Patch the moment it lands.',
        'Your branch (PHP {v}) gets a fix at 14:00 UTC on 2026-10-21. Until it’s applied you’re exposed; interim filtering helps but is not a cure.',
        'Stage the update now. The instant the release is out, apply it. Meanwhile, filter multipart POSTs at the edge and disable <code>session.upload_progress</code>.',
      ],
      supportedPost: [
        'high',
        'High. The fix is out, apply it immediately.',
        'Your branch (PHP {v}) has had a fix since 2026-10-21, and a follow-up fix since 2026-11-19. CISA lists both CVEs as exploited in the wild, so an unpatched server is a live target.',
        'Update to the latest {v}.x release (or your distro’s fixed package) right now, restart PHP-FPM / the web server, then confirm the running version. Keep edge filtering on until you’ve verified.',
      ],
      guardPre: [
        'guard',
        'Partly shielded, but patch is still the fix',
        'Edge filtering of multipart POSTs can blunt early attempts, which buys time. It is <b>not</b> a substitute for the patch: filters get bypassed.',
        'Keep the filter on, then apply the 14:00 UTC release as soon as it’s out. Verify the version afterwards.',
      ],
      guardPost: [
        'guard',
        'Shield up. Now finish the job.',
        'Your edge filter helps, but the real fix shipped on 2026-10-21. Attackers were already reworking payloads to slip past WAF rules, so relying on a WAF alone against a core RCE is a losing bet.',
        'Apply the official patch now, verify the running PHP version, and leave the filter in place as defence-in-depth.',
      ],
      unknown: [
        'high',
        'Treat as exposed until proven otherwise',
        'If you’re unsure of your version or protection, assume the worst: a default PHP install in the claimed range is reportedly reachable with no special conditions.',
        'Find your PHP version (<code>php -v</code> / your host panel), then follow the supported-branch or EOL path above. Don’t wait to be certain.',
      ],
    },

    nmTl: 'The race',
    tlH: 'Leaked early. Patched late. Exploited fast.',
    tlLead:
      'What makes php2shell frightening isn’t only the bug. It’s the timeline. Details got out before the fix, turning disclosure into a sprint.',
    tl: [
      [
        '2026-10-20',
        '~2 days early',
        false,
        'Details leak',
        'Information leaked ahead of coordinated disclosure. PHP issues an advance notice; CERT-EU publishes Security Advisory 2026-018.',
      ],
      [
        '2026-10-21',
        '14:00 UTC',
        true,
        'Out-of-cycle security release',
        'PHP ships fixes for 8.2, 8.3, 8.4 and 8.5. End-of-life branches get nothing.',
      ],
      [
        '2026-10-21',
        '+~15 min',
        true,
        'Weaponisation window',
        'Sansec warned that diffing the patch could lead to mass exploitation within minutes. It later revised that to “less likely”.',
      ],
      [
        '2026-10-22',
        'original date',
        false,
        'Planned disclosure',
        'The coordinated disclosure date the leak jumped ahead of. Cloudflare had already reported attack traffic against its customers on 10-21.',
      ],
      [
        '2026-10-23',
        'follow-up',
        false,
        'Third CVE noted',
        'PHP flags CVE-2026-115560, a narrower upload-progress bug the 10-21 releases still have. It only matters when a session is written and read with different <code>session.serialize_handler</code> settings. Fixed on 2026-11-19.',
      ],
      [
        '2026-10-26',
        'CISA KEV',
        true,
        'Confirmed exploited',
        'CISA adds both CVEs to the Known Exploited Vulnerabilities catalog.',
      ],
      [
        '2026-11-19',
        'regular release',
        true,
        'Follow-up fixes',
        'PHP 8.5.13 / 8.4.28 / 8.3.37 / 8.2.36 fix CVE-2026-129481, an incomplete fix for CVE-2026-109619 on 8.3 and later, and CVE-2026-115560. On 8.5, CVE-2026-129182 closes more ways the stale backtrace survives shutdown. PHP 8.6.0 ships the same day with all of them.',
      ],
    ],

    nmMx: 'Blast radius',
    mxH: 'Who gets a patch, and who doesn’t.',
    mxLead:
      'PHP fixed only the supported branches. Older ones get no official release; upgrading is the way out.',
    mxHead: ['PHP branch', 'Fixed in', 'Action'],
    mx: [
      ['8.6', 'ok', '8.6.0', 'Released 2026-11-19 with every fix'],
      ['8.5', 'ok', '8.5.13', 'Update to 8.5.13+ (8.5.12 fixed the original two)'],
      ['8.4', 'ok', '8.4.28', 'Update to 8.4.28+ (8.4.27 fixed the original two)'],
      ['8.3', 'ok', '8.3.37', 'Update to 8.3.37+ (8.3.36 fixed the original two)'],
      ['8.2', 'ok', '8.2.36', 'Update to 8.2.36+; 8.2 is EOL on 2026-12-31'],
      ['8.1', 'eol', 'No release (EOL)', 'Vendor backport if you have one, then 8.3+'],
      ['8.0 / 7.x / 5.x', 'eol', 'No release (EOL)', 'Vendor backport if you have one, then 8.3+'],
    ],
    dxLead:
      'Distro packages backport the fix, so their version numbers won’t match upstream. Fixed packages as of 2026-12-14, including the 2026-11-19 follow-up:',
    dxHead: ['OS / image', 'Fixed package', 'Note'],
    dx: [
      ['Debian 13 trixie', 'ok', 'php8.4 8.4.28-1~deb13u1', 'DSA-6641-1'],
      ['Debian 12 bookworm', 'ok', 'php8.2 8.2.36-1~deb12u1', 'DLA-4916-1'],
      ['Ubuntu 26.10', 'ok', 'php8.5 8.5.9-0ubuntu2.2', 'USN-9185-1'],
      ['Ubuntu 26.04', 'ok', 'php8.5 8.5.4-0ubuntu1.6', 'USN-9185-1'],
      ['Ubuntu 24.04', 'ok', 'php8.3 8.3.6-0ubuntu0.24.04.14', 'USN-9185-1'],
      ['Ubuntu 22.04', 'ok', 'php8.1 8.1.2-1ubuntu2.29', 'USN-9185-1'],
      ['Ubuntu 20.04 ESM', 'ok', 'php7.4 7.4.3-4ubuntu2.29+esm6', 'Ubuntu Pro required'],
      ['AlmaLinux 8 / 9 / 10', 'ok', 'all php streams', 'Fixed 2026-10-21, incl. retired streams'],
      [
        'RHEL 8 / 9 / 10',
        'ok',
        'all php streams',
        'RHSB-2026-013; follow-up for 9 / 10 shipped 2026-11-20 to 11-24',
      ],
      [
        'Alpine 3.24 / edge',
        'ok',
        'php83 8.3.37 · php84 8.4.28 · php85 8.5.13',
        'Includes the follow-up',
      ],
      [
        'Alpine 3.22 / 3.23',
        'eol',
        'php83 8.3.36 · php84 8.4.27',
        'Original two only; CVE-2026-129481 not listed yet',
      ],
      [
        'Docker php images',
        'ok',
        '8.6.0 · 8.5.13 · 8.4.28 · 8.3.37 · 8.2.36',
        'Re-pull and rebuild your images',
      ],
    ],
    mxTargetsLead: 'Reportedly demonstrated against, among others:',
    targets: [
      'WordPress',
      'Drupal',
      'Joomla',
      'Magento',
      'Laravel',
      'Symfony',
      'MediaWiki',
      'phpBB',
      'WHMCS',
    ],

    nmDef: 'Defense',
    defH: 'Patch, filter, upgrade. In that order.',
    defLead:
      'Perfect detection is hard; removing the precondition is stronger. The priority is simple: get onto a patched version. Everything else buys time until you do.',
    mythX: '✕ Myth',
    mythP:
      '<b>“Disable system() or use a WAF and you’re fine.”</b> Not here. This is a memory-safety bug in PHP’s core, so <code>disable_functions</code> is irrelevant, and CSP is for client-side (XSS), not a server-side core RCE. A WAF filter helps for hours; the patch is the fix.',
    def: [
      [
        '01',
        'Patch to a fixed release',
        'Primary',
        'Update to 8.5.13 / 8.4.28 / 8.3.37 / 8.2.36 or later, or 8.6.0 (or your distro’s fixed package), restart PHP-FPM / the web server, and confirm with <code>php -v</code>. This is the only real cure.',
        true,
      ],
      [
        '02',
        'Filter multipart POST at the edge',
        '',
        'Until patched, block or heavily restrict <code>multipart/form-data</code> POSTs at a WAF / Cloudflare. Emergency rules exist as a stopgap, not a replacement for patching.',
        false,
      ],
      [
        '03',
        'Disable upload-progress tracking',
        '',
        'Set <code>session.upload_progress.enabled=0</code> in php.ini or the FPM pool (not <code>ini_set()</code>) and restart the workers. Partial only: it blocks the known path for CVE-2026-109619, not CVE-2026-109618.',
        false,
      ],
      [
        '04',
        'PHP 8.5: turn off fatal error backtraces',
        '',
        'Only if you cannot update yet. Set <code>fatal_error_backtraces=0</code> in php.ini or the FPM pool (not per request) and restart every worker. This removes the producer in the confirmed CVE-2026-109619 RCE path. Partial only: it does not cover other request-owned state.',
        false,
      ],
      [
        '05',
        'Remove the per-request memory limit',
        '',
        'Only if you cannot update yet. Set and enforce <code>memory_limit=-1</code> administratively for CVE-2026-109618, restart every worker, and check that no pool, directory or app setting restores a finite limit. PHP itself calls this incomplete: a failed underlying allocation can still hit the bug. Keep <code>post_max_size</code> conservative while it is on.',
        false,
      ],
      [
        '06',
        'Upgrade anything end-of-life',
        '',
        '8.1, 8.0, 7.x and 5.x get no official release. Take a vendor backport if you have one, then upgrade to 8.3+.',
        false,
      ],
      [
        '07',
        'Watch for post-exploitation',
        '',
        'Alert on the web process spawning a shell, unfamiliar child processes, or new files in web dirs. Right after the patch is public is when scanning spikes.',
        false,
      ],
      [
        '08',
        'Verify, don’t assume',
        '',
        'Confirm the running PHP version on every host: containers, legacy VMs, that one forgotten box. Fleets fail where a single unpatched server hides.',
        false,
      ],
    ],

    footLead:
      '<b>php2shell-anatomy</b> is an awareness page explaining a fresh PHP zero-day (CVE-2026-109618 / CVE-2026-109619) so people patch in time. Built for defenders.',
    footDisc:
      'No exploit code, payloads or reproduction steps are included, by design. Technical claims are drawn from PHP’s advisories, CISA, distro security trackers and public reporting, last checked 2026-12-14. Verify against php.net and your vendor before acting.',
  },

  ja: {
    _label: 'EN',
    badge: 'ゼロデイ · 注意喚起',
    crit: 'CVSS v4.0 9.2 · 緊急',
    h1: 'ただのPOSTで、<br>PHPは<span class="g">奪われる</span>。',
    sub: 'アップロード欄も、ログインも要らない。PHP公式アドバイザリによれば、普通のHTTPリクエストからの未認証コード実行が <span class="hot">Apache mod_php</span> で実証済み。PHP-FPM では CVE-2026-109619 のセッション経路で実証され、CVE-2026-109618 もソース解析上は影響を受けるとされる。それが php2shell。手遅れになる前にパッチを当ててほしくて、このページを作った。',
    statusHead: 'パッチ状況 · 2026-10-21 修正 · CISA KEV 2026-10-26 · 追加修正 2026-11-19',
    stats: [
      ['9.2', 'CVSS v4.0', ''],
      ['未認証', 'ログイン不要', ''],
      ['PHP 5.4+', '影響主張', 'cool'],
      ['KEV', 'CISA: 実際に悪用', 'cool'],
    ],
    preBig: 'パッチまで T− {t}',
    preNote:
      'PHPは <b>2026-10-21 14:00 UTC</b> に 8.2 / 8.3 / 8.4 / 8.5 向けの緊急リリースを出す。更新準備は今のうちに。パッチ公開から武器化までの猶予はごく短いと見られている。',
    postBig: 'パッチ公開済み · 今すぐ更新を',
    postNote:
      '修正版は 8.5.12 / 8.4.27 / 8.3.36 / 8.2.35(2026-10-21)。CISAは 2026-10-26 に両CVEを <b>Known Exploited Vulnerabilities</b> カタログに追加した。実際に悪用されている。2026-11-19 の <b>8.5.13 / 8.4.28 / 8.3.37 / 8.2.36</b>(と 8.6.0)は CVE-2026-109619 の修正漏れを塞いでいるので、最初からこちらへ。',
    liveTag: 'live',

    lineageK: '系譜',
    lineage: [
      ['Heartbleed', '2014'],
      ['Shellshock', '2014'],
      ['Log4Shell', '2021'],
      ['php2shell', '2026'],
    ],

    pmKicker: '投稿の引用',
    pmTitle: '首相まで「今夜パッチ当てて」と言ってくる脆弱性。',
    pmBody:
      '皆様に、今夜に対応して頂きたい大至急のお願いです。<br><br>多くのウェブサイトで使用されているPHPに関し、PHPのセキュリティチームが、重大な2件の脆弱性に関する注意喚起を行っています。<br><br>公開しているウェブサイトでPHPを使用しているか確認し、今夜、10月21日午後11時（日本時間）に公開される修正パッチについて、可及的速やかに適用できるよう準備をお願いします。<br><br>修正パッチを速やかに適用することが困難な場合は、例えばウェブサイト等を一時的に停止させることも、リスクを低減させるための有効策の一つと考えられます。<br><br>国家サイバー統括室のXアカウントでも関係する情報を発信していますので、そちらも参考にして下さい。',
    pmAttrib:
      '高市早苗首相(@takaichi_sanae)のX投稿より引用。2026年10月21日 22時前(日本時間)の投稿。',
    pmViewOn: 'Xの元投稿',
    pmQuip:
      '政府のトップにメンテ時刻を告知される脆弱性。「昼メシのあとで」はもう通用しない。<b>日本時間 今夜23:00 = 14:00 UTC</b>、このページ上部と同じ時計だ。',

    nmWhy: 'なぜ桁違いか',
    whyH: '「うちは関係ない」が通じない。',
    whyLead:
      '普通のWebシェルは「脆弱なアプリに1ファイル置かれる」話。php2shell は違う。穴は <b>PHPそのもの(コア)</b> にあるとされ、特別な機能も危険な設定も要らない。PHPで動くサイトは原則みんな射程に入る。',
    why: [
      [
        '01 · コアの穴',
        'プラグインでなく、PHP本体',
        'WordPressプラグインや特定フレームワークの不具合ではない。PHPインタプリタ側の問題とされ、<b>何で作られたサイトかを問わない</b>。',
      ],
      [
        '02 · デフォルト有効',
        '特別な設定は要らない',
        'CVE-2026-109619 で実証された経路 <code>session.upload_progress</code> は <b>PHP 5.4以降デフォルトで有効</b>。危険な設定をしていなくても成立しうる。',
      ],
      [
        '03 · 未認証',
        'ログインもアップロード欄も不要',
        'アップロード機能が無いサイトでも、<b>任意のPHPエンドポイントへのPOST</b>で届きうる。「アップロードを塞いだ」では守れない。',
      ],
      [
        '04 · エコシステム全域',
        '主要CMS/FWで実証',
        'リーク動画では WordPress・Drupal・Joomla・Magento・Laravel・Symfony・MediaWiki・phpBB・WHMCS での動作が示されたと報じられている。',
      ],
    ],

    nmHow: '仕組み',
    howH: '平たく言うと。手順は出さない。',
    howLead:
      '深刻さを理解するのに攻撃手順は要らない。防御側に役立つ範囲で、武器を渡さずに「形」だけ示す。',
    howCaution:
      '以下の仕組みは高レベルの説明で、PHP公式のアドバイザリ(GHSA-w8hw-w9fx-j79w / GHSA-6wmf-4rv5-p3rp)に基づく。2件は別々のバグ。再現手順は一切載せていない。',
    how: [
      [
        '届く経路',
        '普通のリクエスト、デフォルト設定',
        'ログインも特別な機能も要らない。CVE-2026-109619 で実証された経路は、デフォルト有効の組み込み機能「アップロード進捗追跡」。だから普通のPOSTでも届きうる。',
        'entry',
      ],
      [
        'バグの種類',
        'メモリ安全性の不具合が2件',
        'CVE-2026-109618: リクエスト用メモリの準備が途中のままメモリ不足(OOM)で処理が打ち切られ、終了処理が壊れたメモリに触れる。CVE-2026-109619: 常駐ワーカーが、前の失敗したリクエストで解放済みのメモリを指す内部状態を持ち越して使う(use-after-free)。どちらも攻撃者のコード実行へ誘導されうる。',
        'defect',
      ],
      [
        '行き着く先',
        'Webユーザ権限でのコード実行',
        '最終的に到達するのはリモートコード実行。PHP/Webプロセスの権限でコマンドが走り、そこから機密やDB認証情報の窃取、内部への横移動、恒久的なシェル設置へ。',
        'impact',
      ],
    ],

    nmSeq: '攻撃シーケンス',
    seqH: '侵入は、こうして進む。',
    seqLead:
      '攻撃者の側から見れば、ただの手順だ。彼らが通る段階と、その各段であなたが何を失うのかを見てほしい。手順書ではなく、結末の話。',
    seqDamage: '失うもの',
    attackSeq: [
      [
        '偵察',
        '狙われるのは「あなた」ではない。スキャナに拾われる。',
        '攻撃者は脆弱なPHP帯のサーバーをインターネット全体で一斉スキャンする。誰かに選ばれたのではなく、あなたのアドレスが条件に一致しただけ。',
        'ネット規模で自動的に標的化される。',
      ],
      [
        '侵入',
        'ごく普通のリクエスト1発、警報は鳴らない',
        '正常に見えるPOSTがコアの穴に届く。ログインもアップロード欄も不要で、アプリのログに「攻撃らしさ」はほとんど残らない。',
        'Webユーザ権限でサーバー上にコードが走る。',
      ],
      [
        '掌握',
        'サーバーは、彼らの命令を聞くようになる',
        'コード実行を得た時点で、箱は攻撃者に応答する。アプリのソース、設定、環境変数が読まれる。',
        'ソース・設定・機密が露出。',
      ],
      [
        '略奪',
        '秘密が、そのまま持ち出される',
        'DB認証情報、APIキー、セッション秘密、顧客データが収集され、ひそかに外部へ送られる。',
        '情報漏洩。認証情報の窃取。',
      ],
      [
        '横展開',
        '被害は、内側へ広がる',
        '盗んだ認証情報と内部到達性で、DBや内部サービス、隣のホストへ移動する。通信は通常のWebリクエストに偽装される。',
        '被害がWebサーバーの外へ拡大。',
      ],
      [
        '居座り',
        'パッチを当てても、居座られる',
        '隠しバックドアが残され、ランサムウェアが仕込まれることもある。穴を塞いでも、既に入った者は追い出せない。',
        '潜伏・身代金・サービス停止。',
      ],
    ],

    seqPlay: '攻撃を再生',
    seqReplay: 'もう一度',
    seqThreat: '脅威度',
    seqIllus: '説明用の再現 · 実データではない',
    seqNodes: {
      attacker: '攻撃者',
      edge: 'エッジ / WAF',
      web: 'あなたのPHPサーバー',
      db: 'データベース',
      internal: '内部ネットワーク',
    },
    attackTerm: [
      [
        '$ 0.0.0.0/0 を一斉スキャン :80,443',
        '[+] PHPホスト N,NNN,NNN 台を特定',
        '[>] target.example.com → PHP 8.3 ・範囲内',
      ],
      [
        '[*] ごく普通の POST を /any.php へ',
        '[+] 200 OK ・認証なし・アプリのログに残らず',
        '[+] www-data 権限でコード実行',
      ],
      ['$ id → uid=33(www-data)', '$ cat config.php', '[+] DB_PASS・APIキーを取得'],
      [
        '[*] users テーブルを吸い出し …',
        '[+] NNN,NNN 件を外部送信',
        '[+] 有効なAPIキー NN 本を奪取',
      ],
      ['$ mysql -h db-internal …', '[+] 10.0.0.0/24 へ横移動', '[+] 内部ホスト N 台に到達'],
      ['[*] バックドアを設置 …', '[+] 永続化を確立', '[!] ランサムウェアを配置'],
    ],

    nmExp: '露出チェック',
    expH: 'あなたは露出している？',
    expLead:
      '状況を選ぶと、ざっくりの方向付けが出る(スキャンではない)。迷ったら「露出している」前提でパッチを。',
    expQ1: 'PHPのブランチ',
    expQ2: 'WAF/Cloudflareで multipart POST を制限している？',
    verOpts: [
      ['8.6', '8.6'],
      ['8.5', '8.5'],
      ['8.4', '8.4'],
      ['8.3', '8.3'],
      ['8.2', '8.2'],
      ['8.1以前', 'eol'],
      ['不明', 'unknown'],
    ],
    wafOpts: [
      ['はい', 'yes'],
      ['いいえ', 'no'],
      ['不明', 'unknown'],
    ],
    levelLabels: { crit: '緊急', high: '高', guard: '遮蔽' },
    verdicts: {
      eol: [
        'crit',
        '緊急。しかもパッチは来ない。',
        'あなたのブランチはEOL。PHP公式の修正は 8.2〜8.5 のみ(8.6 は修正込みで出た)。一部ベンダー(Ubuntu ESM、AlmaLinux、商用LTS)がバックポートしているが応急処置で、WAFルールも時間稼ぎにしかならない。',
        'ベンダーの修正パッケージがあれば入れ、8.3+ へ上げる(8.2 は 2026-12-31 にEOL)。',
      ],
      supportedPre: [
        'high',
        '高。出た瞬間に当てる。',
        'あなたのブランチ(PHP {v})は 2026-10-21 14:00 UTC に修正が出る。適用まで露出は続く。暫定フィルタは助けになるが治療ではない。',
        '更新を今から準備。リリースされた瞬間に適用を。それまでは multipart POST をエッジで制限し、<code>session.upload_progress</code> を無効化。',
      ],
      supportedPost: [
        'high',
        '高。修正は出た。直ちに適用を。',
        'あなたのブランチ(PHP {v})は 2026-10-21 から修正版があり、2026-11-19 に追加修正も出た。CISAは両CVEを実際に悪用されたものとして登録済み。未適用のサーバーは現役の標的。',
        '最新の {v}.x(またはディストリの修正パッケージ)へ今すぐ更新し、PHP-FPM / Webサーバーを再起動して稼働版を確認。検証が済むまでエッジのフィルタは維持を。',
      ],
      guardPre: [
        'guard',
        '一部は遮蔽。だが治すのはパッチ。',
        'multipart POST のエッジ制限は初期の試行を鈍らせ、時間を稼げる。ただしパッチの<b>代わりにはならない</b>。フィルタは回避される。',
        'フィルタは維持しつつ、14:00 UTC のリリースを出たらすぐ適用。適用後に版を検証。',
      ],
      guardPost: [
        'guard',
        '遮蔽あり。だが仕上げを。',
        'エッジのフィルタは有効だが、本当の修正は 2026-10-21 に出た。攻撃者はWAFルールを避けるようペイロードを作り替えていた。コアRCEにWAF頼みは負ける賭け。',
        '公式パッチを今すぐ適用し、稼働PHP版を検証。フィルタは多層防御として残す。',
      ],
      unknown: [
        'high',
        '確証が持てないなら露出扱い',
        '版も防御も不明なら最悪を想定。主張されている範囲のデフォルト構成は、特別な条件なしで届きうるとされる。',
        'まず PHP の版を確認(<code>php -v</code> / ホスト管理画面)。その上で上のサポート対象／EOLの手順へ。確証を待たない。',
      ],
    },

    nmTl: '時間との競走',
    tlH: '早くリーク、遅れて修正、速攻で悪用。',
    tlLead:
      'php2shell の怖さはバグだけじゃない。タイムラインだ。修正前に情報が出回り、ディスクロージャが短距離走になった。',
    tl: [
      [
        '2026-10-20',
        '約2日早く',
        false,
        '情報リーク',
        '協調ディスクロージャの前に情報が流出。PHPが事前告知、CERT-EUが Security Advisory 2026-018 を公開。',
      ],
      [
        '2026-10-21',
        '14:00 UTC',
        true,
        '緊急セキュリティリリース',
        'PHPが 8.2・8.3・8.4・8.5 向けに修正を公開。EOLブランチには何も出ない。',
      ],
      [
        '2026-10-21',
        '+約15分',
        true,
        '武器化の窓',
        'Sansecはパッチ差分から数分で大規模悪用が始まりうると警告した。のちに「可能性は低い」と修正した。',
      ],
      [
        '2026-10-22',
        '本来の予定日',
        false,
        '予定されていた公開日',
        'リークが先回りした協調ディスクロージャ日。Cloudflareは 10-21 の時点で顧客への攻撃トラフィックを報告していた。',
      ],
      [
        '2026-10-23',
        '追補',
        false,
        '3件目のCVE',
        'PHPが CVE-2026-115560 を告知。アップロード進捗まわりの狭い問題で、10-21 の修正版にも残る。影響するのは、同じセッションを異なる <code>session.serialize_handler</code> で書いて読む場合だけ。2026-11-19 に修正。',
      ],
      [
        '2026-10-26',
        'CISA KEV',
        true,
        '悪用を確認',
        'CISAが両CVEを Known Exploited Vulnerabilities カタログに追加。',
      ],
      [
        '2026-11-19',
        '定例リリース',
        true,
        '追加修正',
        'PHP 8.5.13 / 8.4.28 / 8.3.37 / 8.2.36 が、8.3 以降での CVE-2026-109619 の修正漏れ CVE-2026-129481 と CVE-2026-115560 を修正。8.5 では CVE-2026-129182 で、古いバックトレースが終了処理を生き延びる別の経路も塞いだ。同日に出た PHP 8.6.0 はすべて修正済み。',
      ],
    ],

    nmMx: '影響範囲',
    mxH: 'パッチが来る版、来ない版。',
    mxLead: 'PHP公式の修正はサポート中のブランチだけ。古いブランチは上げるしかない。',
    mxHead: ['PHPブランチ', '修正版', '取るべき行動'],
    mx: [
      ['8.6', 'ok', '8.6.0', '2026-11-19 に全修正込みでリリース'],
      ['8.5', 'ok', '8.5.13', '8.5.13 以降へ(元の2件は 8.5.12 で修正)'],
      ['8.4', 'ok', '8.4.28', '8.4.28 以降へ(元の2件は 8.4.27 で修正)'],
      ['8.3', 'ok', '8.3.37', '8.3.37 以降へ(元の2件は 8.3.36 で修正)'],
      ['8.2', 'ok', '8.2.36', '8.2.36 以降へ。8.2 は 2026-12-31 にEOL'],
      ['8.1', 'eol', '公式版なし(EOL)', 'ベンダーのバックポートがあれば適用、その上で 8.3+ へ'],
      [
        '8.0 / 7.x / 5.x',
        'eol',
        '公式版なし(EOL)',
        'ベンダーのバックポートがあれば適用、その上で 8.3+ へ',
      ],
    ],
    dxLead:
      'ディストリは修正をバックポートするので、版番号は公式と一致しない。修正パッケージ(2026-12-14 時点、2026-11-19 の追加修正込み):',
    dxHead: ['OS / イメージ', '修正パッケージ', '備考'],
    dx: [
      ['Debian 13 trixie', 'ok', 'php8.4 8.4.28-1~deb13u1', 'DSA-6641-1'],
      ['Debian 12 bookworm', 'ok', 'php8.2 8.2.36-1~deb12u1', 'DLA-4916-1'],
      ['Ubuntu 26.10', 'ok', 'php8.5 8.5.9-0ubuntu2.2', 'USN-9185-1'],
      ['Ubuntu 26.04', 'ok', 'php8.5 8.5.4-0ubuntu1.6', 'USN-9185-1'],
      ['Ubuntu 24.04', 'ok', 'php8.3 8.3.6-0ubuntu0.24.04.14', 'USN-9185-1'],
      ['Ubuntu 22.04', 'ok', 'php8.1 8.1.2-1ubuntu2.29', 'USN-9185-1'],
      ['Ubuntu 20.04 ESM', 'ok', 'php7.4 7.4.3-4ubuntu2.29+esm6', 'Ubuntu Pro が必要'],
      [
        'AlmaLinux 8 / 9 / 10',
        'ok',
        '全 php ストリーム',
        '2026-10-21 修正。サポート終了ストリームも含む',
      ],
      [
        'RHEL 8 / 9 / 10',
        'ok',
        '全 php ストリーム',
        'RHSB-2026-013。9 / 10 の追加修正は 2026-11-20〜11-24 に提供',
      ],
      ['Alpine 3.24 / edge', 'ok', 'php83 8.3.37 · php84 8.4.28 · php85 8.5.13', '追加修正込み'],
      [
        'Alpine 3.22 / 3.23',
        'eol',
        'php83 8.3.36 · php84 8.4.27',
        '元の2件のみ。CVE-2026-129481 は未掲載',
      ],
      [
        'Docker php イメージ',
        'ok',
        '8.6.0 · 8.5.13 · 8.4.28 · 8.3.37 · 8.2.36',
        'pull し直してイメージを再ビルド',
      ],
    ],
    mxTargetsLead: 'とりわけ、以下などで実証されたと報じられている。',
    targets: [
      'WordPress',
      'Drupal',
      'Joomla',
      'Magento',
      'Laravel',
      'Symfony',
      'MediaWiki',
      'phpBB',
      'WHMCS',
    ],

    nmDef: '防御',
    defH: '当てる、絞る、上げる。この順で。',
    defLead:
      '完璧な検知は難しい。前提を消すほうが強い。優先順位は単純。まずパッチ版へ。他は全部、それまでの時間稼ぎ。',
    mythX: '✕ 誤解',
    mythP:
      '<b>「system() を止める／WAFを入れれば平気」</b>。ここでは違う。これはPHPコアのメモリ安全性バグなので <code>disable_functions</code> は無関係、CSPはクライアント側(XSS)向けでサーバー側のコアRCEには無力。WAFは数時間の時間稼ぎ。治すのはパッチ。',
    def: [
      [
        '01',
        '修正版へパッチ',
        '最優先',
        '8.5.13 / 8.4.28 / 8.3.37 / 8.2.36 以降か 8.6.0(またはディストリの修正パッケージ)へ更新し、PHP-FPM / Webサーバーを再起動して <code>php -v</code> で確認。唯一の本当の治療。',
        true,
      ],
      [
        '02',
        'multipart POST をエッジで制限',
        '',
        'パッチ前は WAF/Cloudflare で <code>multipart/form-data</code> POST を遮断・強く制限。緊急ルールが暫定策として存在するが、パッチの代替ではない。',
        false,
      ],
      [
        '03',
        'アップロード進捗追跡を無効化',
        '',
        'php.ini か FPM プールで <code>session.upload_progress.enabled=0</code>(<code>ini_set()</code> では効かない)にし、ワーカーを再起動。部分的な緩和で、CVE-2026-109619 の既知の経路は塞ぐが CVE-2026-109618 には効かない。',
        false,
      ],
      [
        '04',
        'PHP 8.5: 致命的エラーのバックトレースを切る',
        '',
        'すぐ更新できない場合だけ。php.ini か FPM プールで <code>fatal_error_backtraces=0</code>(リクエスト単位の上書きではなく)にし、全ワーカーを再起動。CVE-2026-109619 で確認された RCE 経路の起点を取り除く。部分的な緩和で、他のリクエスト所有の状態はカバーしない。',
        false,
      ],
      [
        '05',
        'リクエスト単位のメモリ上限を外す',
        '',
        'すぐ更新できない場合だけ。CVE-2026-109618 向けに <code>memory_limit=-1</code> を管理者設定で強制し、全ワーカーを再起動。プール・ディレクトリ・アプリの設定で有限の上限が戻っていないか確認する。PHP 自身が不完全な緩和と明言している。下層のメモリ確保が失敗すれば、まだバグに届く。有効にしている間は <code>post_max_size</code> を控えめに保つ。',
        false,
      ],
      [
        '06',
        'EOL版は上げる',
        '',
        '8.1・8.0・7.x・5.x に公式リリースは出ない。ベンダーのバックポートがあれば入れ、8.3+ へ上げる。',
        false,
      ],
      [
        '07',
        '侵入後の兆候を監視',
        '',
        'Webプロセスがシェルを起動、見慣れぬ子プロセス、Webディレクトリの新規ファイルにアラート。パッチ公開直後こそスキャンが急増する。',
        false,
      ],
      [
        '08',
        '思い込まず、検証する',
        '',
        '全ホストで稼働PHP版を確認。コンテナ、旧VM、忘れられた1台。艦隊は、未適用の1台が隠れている所から破られる。',
        false,
      ],
    ],

    footLead:
      '<b>php2shell-anatomy</b> は、新しいPHPのゼロデイ(CVE-2026-109618 / CVE-2026-109619)を手遅れになる前に塞いでもらうための注意喚起ページ。防御側のために作った。',
    footDisc:
      '攻撃コード・ペイロード・再現手順は意図的に一切含めていない。技術的記述は PHP公式アドバイザリ、CISA、各ディストリのセキュリティトラッカー、公開報道に基づく(最終確認 2026-12-14)。対応前に php.net と各ベンダーで確認を。',
  },
};
