// All human-readable copy, EN + JA. Both languages are rendered into the page at
// build time; src/scripts/app.ts only switches between them. Sources are listed
// in SOURCES below and in the README.

import type { CheckState } from './logic';

export type Lang = 'en' | 'ja';

/** Label and body of one table row. Bodies may contain inline HTML. */
type Row = [label: string, body: string];

export interface Copy {
  switchTo: string;
  frozen: string;
  title: string;
  description: string;
  h1: string;
  summary: string;

  checkLabel: string;
  checkButton: string;
  checkHint: string;
  /** `{v}` is the version typed in, `{t}` the release to move to. */
  results: Record<CheckState, [verdict: string, action: string]>;
  vendorNote: string;

  versionsCaption: string;
  versionsHead: [branch: string, affected: string, first: string, full: string];
  andOlder: string;
  neverAffected: string;
  noRelease: string;
  notes: Record<string, string>;
  yours: string;

  facts: Row[];

  fixH: string;
  fixSteps: Row[];
  waitH: string;
  waitLead: string;
  waitHead: [string, string];
  waitRows: Row[];
  mythH: string;
  myths: string[];

  packagesH: string;
  packagesLead: string;
  packagesHead: [string, string];
  packages: [os: string, pkgs: string[], note: string][];

  flawsH: string;
  flawsLead: string;
  flawsHead: [string, string];
  flaws: Row[];
  afterH: string;
  after: string[];

  timelineH: string;
  timelineHead: [string, string];
  timeline: Row[];
  postSummary: string;
  post: string;
  postBy: string;
  postLink: string;

  sourcesH: string;
  sourcesLead: string;
}

export const POST_URL = 'https://x.com/takaichi_sanae/status/2112890642590564386';

export const SOURCES: [publisher: string, links: [label: string, url: string][]][] = [
  [
    'PHP',
    [
      ['2026 release announcements', 'https://www.php.net/archive/2026.php'],
      [
        'GHSA-w8hw-w9fx-j79w (CVE-2026-109618)',
        'https://github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w',
      ],
      [
        'GHSA-6wmf-4rv5-p3rp (CVE-2026-109619)',
        'https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp',
      ],
      [
        'GHSA-g3vh-838c-65v7 (CVE-2026-129481)',
        'https://github.com/php/php-src/security/advisories/GHSA-g3vh-838c-65v7',
      ],
      [
        'GHSA-2fjv-p558-g82m (CVE-2026-129182)',
        'https://github.com/php/php-src/security/advisories/GHSA-2fjv-p558-g82m',
      ],
      [
        'GHSA-658j-r8rw-q6mx (CVE-2026-115560)',
        'https://github.com/php/php-src/security/advisories/GHSA-658j-r8rw-q6mx',
      ],
    ],
  ],
  [
    'CISA',
    [
      [
        'Known Exploited Vulnerabilities catalog',
        'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
      ],
    ],
  ],
  [
    'CERT-EU',
    [
      [
        'Security Advisory 2026-018',
        'https://cert.europa.eu/publications/security-advisories/2026-018/',
      ],
    ],
  ],
  ['Debian', [['CVE-2026-109618', 'https://security-tracker.debian.org/tracker/CVE-2026-109618']]],
  [
    'Ubuntu',
    [
      ['CVE-2026-109618', 'https://ubuntu.com/security/CVE-2026-109618'],
      ['USN-9185-1', 'https://ubuntu.com/security/notices/USN-9185-1'],
    ],
  ],
  [
    'Red Hat',
    [['RHSB-2026-013', 'https://access.redhat.com/security/vulnerabilities/RHSB-2026-013']],
  ],
  [
    'AlmaLinux',
    [
      [
        'php2shell: CVE-2026-109618 and CVE-2026-109619',
        'https://almalinux.org/blog/2026-10-21-php2shell-cve-2026-109618-cve-2026-109619/',
      ],
    ],
  ],
  ['Alpine', [['CVE-2026-109618', 'https://security.alpinelinux.org/vuln/CVE-2026-109618']]],
  [
    'Cloudflare',
    [
      [
        'PHP vulnerabilities: WAF protection',
        'https://blog.cloudflare.com/php-vulnerabilities-waf-protection',
      ],
    ],
  ],
  ['Sansec', [['php2shell', 'https://sansec.io/research/php2shell']]],
  [
    'The Hacker News',
    [
      [
        'php2shell: what actually protects you',
        'https://thehackernews.com/2026/10/php2shell-what-actually-protects-you.html',
      ],
    ],
  ],
  [
    'SecurityWeek',
    [
      [
        'Mass exploitation looms for leaked PHP flaws',
        'https://www.securityweek.com/php2shell-mass-exploitation-looms-for-leaked-critical-php-flaws/',
      ],
    ],
  ],
];

export const content: Record<Lang, Copy> = {
  en: {
    switchTo: '日本語',
    frozen: 'Information as of 2026-12-14. This page is no longer updated.',
    title: 'php2shell: affected and fixed PHP versions',
    description:
      'Which PHP versions are affected by php2shell (CVE-2026-109618 and CVE-2026-109619), which releases and distro packages fix it, and what to do if you cannot update. As of 2026-12-14.',
    h1: 'php2shell: is your PHP affected?',
    summary:
      'Two critical flaws in PHP itself, CVE-2026-109618 and CVE-2026-109619, let an attacker run code on a web server without logging in. PHP fixed them on 2026-10-21 and completed the fix on 2026-11-19.',

    checkLabel: 'Your PHP version',
    checkButton: 'Check',
    checkHint: 'Type the number that <code>php -v</code> prints, such as 8.3.6.',
    results: {
      fixed: ['PHP {v} has all the fixes.', 'Nothing to update for php2shell.'],
      partial: [
        'PHP {v} has the first fix only.',
        'Update to {t} or later. The first fix for CVE-2026-109619 was incomplete.',
      ],
      partial82: [
        'PHP {v} fixes the original two flaws only.',
        'Update to {t} or later, which also fixes CVE-2026-115560.',
      ],
      affected: ['PHP {v} is affected.', 'Update to {t} or later.'],
      eol: [
        'PHP {v} is end-of-life. PHP released no fix for it.',
        'Install a fixed package from your OS vendor if there is one, then move to 8.3 or later.',
      ],
      vendor: [
        'PHP {v} here is an OS package, so its number does not tell you.',
        'Compare the full package version with the <a href="#packages-en">fixed packages</a> below.',
      ],
      needsPatch: [
        'The last number is missing.',
        'On PHP {v}, every release from {t} on has all the fixes.',
      ],
      prerelease: ['This page has no data on pre-releases.', 'Move to {t} or later.'],
      newer: [
        'This page has no data on PHP {v}.',
        'It covers PHP up to 8.6, as of 2026-12-14. Check php.net.',
      ],
      unreadable: ['No version number found.', 'Type three numbers with dots, such as 8.3.6.'],
    },
    vendorNote:
      'If PHP came from your Linux distribution, an old number can still be fixed. Check the <a href="#packages-en">package table</a>.',

    versionsCaption: 'Affected and fixed PHP versions',
    versionsHead: [
      'PHP',
      'Affected',
      'First fix <small>2026-10-21</small>',
      'Complete fix <small>2026-11-19</small>',
    ],
    andOlder: '{v} and older',
    neverAffected: 'Released with every fix',
    noRelease:
      'No release from PHP. Use a vendor package if you have one, then move to 8.3 or later.',
    notes: { '8.2': 'End-of-life on 2026-12-31', eol: 'End-of-life' },
    yours: 'Your version',

    facts: [
      ['Severity', 'Critical, CVSS v4.0 score 9.2'],
      [
        'Exploited',
        'Yes. CISA added both CVEs to its Known Exploited Vulnerabilities catalog on 2026-10-26.',
      ],
      [
        'What an attacker needs',
        'An ordinary HTTP POST to any PHP page. No login and no upload form.',
      ],
      [
        'Which sites',
        'Any site that runs PHP, whatever it is built with. The impact is claimed from PHP 5.4 on. Leaked footage reportedly showed it working on WordPress, Drupal, Joomla, Magento, Laravel, Symfony, MediaWiki, phpBB and WHMCS.',
      ],
      [
        'Which setups',
        'PHP’s advisories confirm code execution on Apache mod_php. On PHP-FPM it was shown for CVE-2026-109619, through the session path. CVE-2026-109618 is rated susceptible there from source analysis.',
      ],
    ],

    fixH: 'What to do',
    fixSteps: [
      [
        'Update PHP',
        'Go straight to 8.5.13, 8.4.28, 8.3.37, 8.2.36 or 8.6.0, or a later release, or to your distribution’s <a href="#packages-en">fixed package</a>. This is the only real cure.',
      ],
      [
        'Restart and confirm',
        'Restart PHP-FPM or the web server, then confirm the running version with <code>php -v</code>.',
      ],
      [
        'Check every host',
        'Include containers, old virtual machines and the server nobody remembers.',
      ],
      [
        'Look for a break-in',
        'Updating does not remove someone who is already inside. Look for the web process starting a shell, unfamiliar child processes and new files in web directories.',
      ],
    ],
    waitH: 'If you cannot update yet',
    waitLead: 'Each of these is partial. Use them to buy time, then update.',
    waitHead: ['Measure', 'What it covers'],
    waitRows: [
      [
        'Filter multipart POST',
        'Block or tightly restrict <code>multipart/form-data</code> POSTs at your WAF or CDN. Attackers were already reworking payloads to get past WAF rules. Keep the filter on until you have confirmed the update.',
      ],
      [
        '<code>session.<wbr>upload_progress.<wbr>enabled=0</code>',
        'Blocks the known path for CVE-2026-109619. It does nothing for CVE-2026-109618 or for CVE-2026-129481, the path the first fix missed. Set it in php.ini or the FPM pool, not with <code>ini_set()</code>, and restart the workers.',
      ],
      [
        '<code>fatal_error_<wbr>backtraces=0</code>',
        'PHP 8.5 only. Removes the starting point of the confirmed code-execution path for CVE-2026-109619, but does not cover other request-owned state. Set it in php.ini or the FPM pool, not per request, and restart every worker.',
      ],
      [
        '<code>memory_limit<wbr>=-1</code>',
        'For CVE-2026-109618. Enforce it in the administrator’s settings, restart every worker, and check that no pool, directory or app setting restores a limit. PHP itself calls this incomplete: a failed underlying allocation can still hit the bug. Keep <code>post_max_size</code> conservative while it is on.',
      ],
    ],
    mythH: 'What does not help',
    myths: [
      '<code>disable_functions</code>. The bug is in PHP’s own memory handling, so blocking <code>system()</code> changes nothing.',
      'Removing upload forms. Any PHP page can receive the request.',
      'A content security policy. It protects browsers, not the server.',
    ],

    packagesH: 'Fixed distribution packages',
    packagesLead:
      'Distributions put the fix into the version they already ship, so the numbers do not match PHP’s own. These packages include the 2026-11-19 follow-up unless noted. As of 2026-12-14.',
    packagesHead: ['System', 'Fixed package'],
    packages: [
      ['Debian 13 trixie', ['php8.4 8.4.28-1~deb13u1'], 'DSA-6641-1'],
      ['Debian 12 bookworm', ['php8.2 8.2.36-1~deb12u1'], 'DLA-4916-1'],
      ['Ubuntu 26.10', ['php8.5 8.5.9-0ubuntu2.2'], 'USN-9185-1'],
      ['Ubuntu 26.04', ['php8.5 8.5.4-0ubuntu1.6'], 'USN-9185-1'],
      ['Ubuntu 24.04', ['php8.3 8.3.6-0ubuntu0.24.04.14'], 'USN-9185-1'],
      ['Ubuntu 22.04', ['php8.1 8.1.2-1ubuntu2.29'], 'USN-9185-1'],
      ['Ubuntu 20.04 ESM', ['php7.4 7.4.3-4ubuntu2.29+esm6'], 'Needs Ubuntu Pro'],
      ['AlmaLinux 8, 9, 10', ['All php streams'], 'Fixed on 2026-10-21, including retired streams'],
      [
        'RHEL 8, 9, 10',
        ['All php streams'],
        'RHSB-2026-013. The follow-up for 9 and 10 shipped from 2026-11-20 to 2026-11-24',
      ],
      ['Alpine 3.24, edge', ['php83 8.3.37', 'php84 8.4.28', 'php85 8.5.13'], ''],
      [
        'Alpine 3.22, 3.23',
        ['php83 8.3.36', 'php84 8.4.27'],
        '<strong>First fix only.</strong> CVE-2026-129481 was not listed yet',
      ],
      [
        'Docker php images',
        ['8.6.0', '8.5.13', '8.4.28', '8.3.37', '8.2.36'],
        'Pull again and rebuild your own images',
      ],
    ],

    flawsH: 'What is wrong in PHP',
    flawsLead:
      'php2shell is two separate memory-safety bugs. The 2026-11-19 releases closed three related flaws. This is a summary of PHP’s advisories. It leaves out exploit code, payloads and reproduction steps on purpose.',
    flawsHead: ['Flaw', 'What happens'],
    flaws: [
      [
        'CVE-2026-109618',
        'PHP runs out of memory and gives up while the memory for a request is only half set up. The cleanup that follows then touches the broken memory.',
      ],
      [
        'CVE-2026-109619',
        'A long-lived worker keeps pointing at memory that an earlier failed request already freed, and uses it again. The route shown was upload-progress tracking, <code>session.upload_progress</code>, which has been on by default since PHP 5.4.',
      ],
      ['CVE-2026-129481', 'The first fix for CVE-2026-109619 was incomplete on 8.3 and later.'],
      ['CVE-2026-129182', 'On 8.5, a stale backtrace could survive shutdown in more ways.'],
      [
        'CVE-2026-115560',
        'A narrower upload-progress bug. It only matters when a session is written and read with different <code>session.serialize_handler</code> settings.',
      ],
    ],
    afterH: 'What an attacker gets',
    after: [
      'Commands run with the web server’s permissions. That is enough to read the application’s source, configuration, database passwords and API keys, and to copy out customer records.',
      'With those credentials an attacker can move on to the database and internal services, leave a backdoor, or stage ransomware. Little of this looks like an attack in the application log.',
    ],

    timelineH: 'Timeline',
    timelineHead: ['Date', 'Event'],
    timeline: [
      [
        '2026-10-20',
        'Details leak about two days early. PHP issues an advance notice and CERT-EU publishes Security Advisory 2026-018.',
      ],
      [
        '2026-10-21',
        'PHP releases 8.5.12, 8.4.27, 8.3.36 and 8.2.35 out of cycle at 14:00 UTC. Cloudflare reports attack traffic against its customers the same day. Sansec warns that mass exploitation could start within minutes of the patch, and later revises that to “less likely”.',
      ],
      ['2026-10-22', 'The date originally planned for disclosure.'],
      ['2026-10-23', 'PHP announces CVE-2026-115560, which the 2026-10-21 releases still had.'],
      ['2026-10-26', 'CISA lists both original CVEs as exploited.'],
      [
        '2026-11-19',
        'PHP releases 8.5.13, 8.4.28, 8.3.37 and 8.2.36 with the follow-up fixes, and 8.6.0 with all of them.',
      ],
    ],
    postSummary: 'Japan’s prime minister also asked site owners to prepare for the 2026-10-21 fix',
    post: 'An urgent request for tonight.<br><br>PHP’s security team has issued an advisory about two critical vulnerabilities in PHP, which is used by a great many websites.<br><br>Please check whether your public sites use PHP, and prepare to apply the fix released tonight at 23:00 JST as quickly as possible.<br><br>If applying it promptly is difficult, temporarily taking the site offline is one effective way to reduce risk.<br><br>Our national cyber office is posting related information on its X account too, so please refer to that as well.',
    postBy:
      'Prime Minister Sanae Takaichi (@takaichi_sanae) on X, posted shortly before 22:00 JST on 2026-10-21. English translation of the Japanese original.',
    postLink: 'Original post on X',

    sourcesH: 'Sources',
    sourcesLead:
      'Last checked 2026-12-14. Releases after that date are not covered, so confirm with php.net and your OS vendor before you act.',
  },

  ja: {
    switchTo: 'English',
    frozen: '2026-12-14 時点の情報です。このページの更新は終了しました。',
    title: 'php2shell: 影響を受けるPHPと修正版',
    description:
      'php2shell(CVE-2026-109618、CVE-2026-109619)の影響を受けるPHPのバージョン、修正版と各ディストリビューションの修正パッケージ、すぐに更新できない場合の対処をまとめました。2026-12-14 時点。',
    h1: 'php2shell: <span class="nb">あなたのPHPは</span><span class="nb">大丈夫？</span>',
    summary:
      'PHP本体に2件の重大な脆弱性(CVE-2026-109618、CVE-2026-109619)が見つかりました。ログインなしで、Webサーバー上で任意のコードを実行されるおそれがあります。修正版は 2026-10-21 に、修正漏れを塞いだ版は 2026-11-19 に公開されています。',

    checkLabel: 'PHPのバージョン',
    checkButton: '確認',
    checkHint: '<code>php -v</code> で表示される番号を入力してください(例: 8.3.6)。',
    results: {
      fixed: ['PHP {v} はすべて修正済みです。', 'php2shell のための更新は不要です。'],
      partial: [
        'PHP {v} に入っているのは最初の修正だけです。',
        '{t} 以降に更新してください。CVE-2026-109619 の最初の修正には漏れがありました。',
      ],
      partial82: [
        'PHP {v} で直っているのは最初の2件だけです。',
        'CVE-2026-115560 も修正された {t} 以降に更新してください。',
      ],
      affected: ['PHP {v} は影響を受けます。', '{t} 以降に更新してください。'],
      eol: [
        'PHP {v} はサポートが終了しており、PHP公式の修正版はありません。',
        'OSベンダーの修正パッケージがあれば適用し、そのうえで 8.3 以降へ移行してください。',
      ],
      vendor: [
        'この PHP {v} はOSのパッケージなので、番号だけでは判断できません。',
        'パッケージのバージョン全体を、下の<a href="#packages-ja">修正パッケージの表</a>と見比べてください。',
      ],
      needsPatch: [
        '末尾の番号まで入力してください。',
        'PHP {v} では、{t} 以降ならすべて修正済みです。',
      ],
      prerelease: ['正式リリース前の版の情報はありません。', '{t} 以降に更新してください。'],
      newer: [
        'PHP {v} の情報はありません。',
        'このページが扱うのは、2026-12-14 時点の PHP 8.6 までです。php.net で確認してください。',
      ],
      unreadable: [
        'バージョン番号を読み取れませんでした。',
        '8.3.6 のように、数字をドットで区切って入力してください。',
      ],
    },
    vendorNote:
      'Linuxディストリビューションが配布するPHPは、番号が古くても修正済みのことがあります。<a href="#packages-ja">パッケージの表</a>で確認してください。',

    versionsCaption: '影響を受けるPHPのバージョンと修正版',
    versionsHead: [
      'PHP',
      '影響あり',
      '最初の修正 <small>2026-10-21</small>',
      '修正完了 <small>2026-11-19</small>',
    ],
    andOlder: '{v} <span class="nb">以前</span>',
    neverAffected: '最初から修正済み',
    noRelease:
      'PHP公式の修正版はありません。ベンダーの修正パッケージがあれば適用し、そのうえで 8.3 以降へ移行してください。',
    notes: { '8.2': '2026-12-31 サポート終了', eol: 'サポート終了' },
    yours: '入力した版',

    facts: [
      ['深刻度', '緊急(CVSS v4.0 スコア 9.2)'],
      [
        '悪用の有無',
        'あり。CISAが 2026-10-26 に、2件とも「悪用が確認された脆弱性」のカタログ(KEV)に追加しました。',
      ],
      [
        '攻撃の条件',
        'PHPのページに普通の HTTP POST を送るだけで届きます。ログインもアップロード欄も必要ありません。',
      ],
      [
        '対象のサイト',
        'PHPで動くサイトなら、何で作られているかは問いません。影響は PHP 5.4 以降とされています。流出した動画では WordPress、Drupal、Joomla、Magento、Laravel、Symfony、MediaWiki、phpBB、WHMCS で動作していたと報じられました。',
      ],
      [
        '対象の構成',
        'Apache mod_php では、コードを実行できることをPHP公式アドバイザリが確認しています。PHP-FPM では CVE-2026-109619 がセッション経由で実証されました。CVE-2026-109618 も、ソースコードの解析から影響を受けるとされています。',
      ],
    ],

    fixH: '対策',
    fixSteps: [
      [
        'PHPを更新する',
        '8.5.13、8.4.28、8.3.37、8.2.36、8.6.0 のいずれか、またはそれ以降の版に直接更新します。ディストリビューションの<a href="#packages-ja">修正パッケージ</a>でもかまいません。根本的な対策はこれだけです。',
      ],
      [
        '再起動して確認する',
        'PHP-FPM またはWebサーバーを再起動し、動いているバージョンを <code>php -v</code> で確認します。',
      ],
      [
        'すべてのホストを調べる',
        'コンテナや古い仮想マシン、存在を忘れられているサーバーも見落とさないでください。',
      ],
      [
        '侵入の跡を探す',
        '更新しても、すでに入り込んだ攻撃者は追い出せません。Webのプロセスがシェルを起動していないか、見慣れない子プロセスやWebディレクトリの新しいファイルがないかを調べます。',
      ],
    ],
    waitH: 'すぐに更新できない場合',
    waitLead: 'どれも部分的な対策です。時間を稼ぐために使い、その間に更新してください。',
    waitHead: ['対策', '効果と注意点'],
    waitRows: [
      [
        'multipart POST の制限',
        'WAFやCDNで <code>multipart/form-data</code> の POST を遮断するか、厳しく制限します。攻撃者はすでにWAFのルールをすり抜ける工夫を始めていました。更新を確認できるまでは制限を続けてください。',
      ],
      [
        '<code>session.<wbr>upload_progress.<wbr>enabled=0</code>',
        'CVE-2026-109619 の既知の経路を塞ぎます。CVE-2026-109618 と、最初の修正で漏れた CVE-2026-129481 には効きません。<code>ini_set()</code> ではなく php.ini か FPM のプール設定に書き、ワーカーを再起動します。',
      ],
      [
        '<code>fatal_error_<wbr>backtraces=0</code>',
        'PHP 8.5 専用です。CVE-2026-109619 でコード実行が確認された経路の起点をなくしますが、リクエストに属するほかの状態までは守れません。リクエストごとではなく php.ini か FPM のプール設定に書き、すべてのワーカーを再起動します。',
      ],
      [
        '<code>memory_limit<wbr>=-1</code>',
        'CVE-2026-109618 向けです。管理者側の設定で強制し、すべてのワーカーを再起動して、プールやディレクトリ、アプリの設定で上限が戻っていないことを確かめます。PHP自身も不完全な対策だとしています。その下のメモリ確保が失敗すれば、同じ不具合が起こりえます。設定中は <code>post_max_size</code> を控えめにしてください。',
      ],
    ],
    mythH: '効果がない対策',
    myths: [
      '<code>disable_functions</code>。PHP本体のメモリ処理の不具合なので、<code>system()</code> を禁止しても防げません。',
      'アップロード欄の撤去。どのPHPページでもリクエストは受け取れます。',
      'CSP(コンテンツセキュリティポリシー)。ブラウザを守る仕組みで、サーバーは守れません。',
    ],

    packagesH: '各ディストリビューションの修正パッケージ',
    packagesLead:
      'ディストリビューションは、配布中の版に修正だけを取り込みます。そのため番号はPHP公式と一致しません。注記がないものは 2026-11-19 の追加修正も含みます。2026-12-14 時点の情報です。',
    packagesHead: ['システム', '修正パッケージ'],
    packages: [
      ['Debian 13 trixie', ['php8.4 8.4.28-1~deb13u1'], 'DSA-6641-1'],
      ['Debian 12 bookworm', ['php8.2 8.2.36-1~deb12u1'], 'DLA-4916-1'],
      ['Ubuntu 26.10', ['php8.5 8.5.9-0ubuntu2.2'], 'USN-9185-1'],
      ['Ubuntu 26.04', ['php8.5 8.5.4-0ubuntu1.6'], 'USN-9185-1'],
      ['Ubuntu 24.04', ['php8.3 8.3.6-0ubuntu0.24.04.14'], 'USN-9185-1'],
      ['Ubuntu 22.04', ['php8.1 8.1.2-1ubuntu2.29'], 'USN-9185-1'],
      ['Ubuntu 20.04 ESM', ['php7.4 7.4.3-4ubuntu2.29+esm6'], 'Ubuntu Pro が必要'],
      [
        'AlmaLinux 8, 9, 10',
        ['すべての php ストリーム'],
        '2026-10-21 に修正。提供が終了したストリームも含む',
      ],
      [
        'RHEL 8, 9, 10',
        ['すべての php ストリーム'],
        'RHSB-2026-013。9 と 10 の追加修正は 2026-11-20 から 2026-11-24 にかけて提供',
      ],
      ['Alpine 3.24, edge', ['php83 8.3.37', 'php84 8.4.28', 'php85 8.5.13'], ''],
      [
        'Alpine 3.22, 3.23',
        ['php83 8.3.36', 'php84 8.4.27'],
        '<strong>最初の修正のみ。</strong>CVE-2026-129481 はまだ掲載されていませんでした',
      ],
      [
        'Docker の php イメージ',
        ['8.6.0', '8.5.13', '8.4.28', '8.3.37', '8.2.36'],
        '取得し直して、自分のイメージも再ビルドする',
      ],
    ],

    flawsH: 'PHPの何が問題だったか',
    flawsLead:
      'php2shell は、メモリの扱いに関する別々の2件の不具合です。関連する別の3件も、2026-11-19 の版で修正されました。以下はPHP公式アドバイザリの要約です。攻撃コードや再現手順は、意図的に載せていません。',
    flawsHead: ['脆弱性', '内容'],
    flaws: [
      [
        'CVE-2026-109618',
        'リクエスト用のメモリを準備している途中でメモリが足りなくなり、処理が打ち切られます。その後の終了処理が、壊れた状態のメモリに触れてしまいます。',
      ],
      [
        'CVE-2026-109619',
        '動き続けるワーカーが、前に失敗したリクエストで解放済みになったメモリを指したまま、それを再び使ってしまいます。実証に使われた経路は、アップロードの進捗を記録する <code>session.upload_progress</code> です。PHP 5.4 以降は標準で有効になっています。',
      ],
      ['CVE-2026-129481', '8.3 以降で、CVE-2026-109619 の最初の修正に漏れがありました。'],
      [
        'CVE-2026-129182',
        '8.5 で、古いバックトレースが終了処理の後まで残る経路がほかにもありました。',
      ],
      [
        'CVE-2026-115560',
        'アップロードの進捗記録に関する、影響範囲の狭い不具合です。同じセッションを、異なる <code>session.serialize_handler</code> の設定で書き込み、読み出す場合だけ影響します。',
      ],
    ],
    afterH: '攻撃されるとどうなるか',
    after: [
      'Webサーバーの権限でコマンドを実行されます。アプリケーションのソースコードや設定、データベースのパスワード、APIキーを読まれ、顧客情報を持ち出されるおそれがあります。',
      '盗まれた認証情報は、データベースや社内サービスへの侵入に使われます。バックドアやランサムウェアを仕込まれることもあります。アプリケーションのログには、攻撃らしい記録がほとんど残りません。',
    ],

    timelineH: '経緯',
    timelineHead: ['日付', 'できごと'],
    timeline: [
      [
        '2026-10-20',
        '公開予定の約2日前に情報が流出。PHPが事前告知を出し、CERT-EUが Security Advisory 2026-018 を公開。',
      ],
      [
        '2026-10-21',
        'PHPが 14:00 UTC(日本時間 23:00)に 8.5.12、8.4.27、8.3.36、8.2.35 を緊急リリース。同じ日にCloudflareが、顧客への攻撃通信を報告。Sansecは、修正の公開から数分で大規模な悪用が始まりうると警告し、のちに「可能性は低い」と改めた。',
      ],
      ['2026-10-22', '当初の公開予定日。'],
      ['2026-10-23', 'PHPが CVE-2026-115560 を告知。2026-10-21 の修正版にも残っていた。'],
      ['2026-10-26', 'CISAが、最初の2件を悪用が確認された脆弱性として登録。'],
      [
        '2026-11-19',
        'PHPが追加修正を入れた 8.5.13、8.4.28、8.3.37、8.2.36 と、すべて修正済みの 8.6.0 をリリース。',
      ],
    ],
    postSummary: '2026-10-21 には、首相も修正版の適用準備を呼びかけた',
    post: '皆様に、今夜に対応して頂きたい大至急のお願いです。<br><br>多くのウェブサイトで使用されているPHPに関し、PHPのセキュリティチームが、重大な2件の脆弱性に関する注意喚起を行っています。<br><br>公開しているウェブサイトでPHPを使用しているか確認し、今夜、10月21日午後11時（日本時間）に公開される修正パッチについて、可及的速やかに適用できるよう準備をお願いします。<br><br>修正パッチを速やかに適用することが困難な場合は、例えばウェブサイト等を一時的に停止させることも、リスクを低減させるための有効策の一つと考えられます。<br><br>国家サイバー統括室のXアカウントでも関係する情報を発信していますので、そちらも参考にして下さい。',
    postBy:
      '高市早苗首相(@takaichi_sanae)のXへの投稿。2026-10-21 の22時前(日本時間)に投稿されたもの。',
    postLink: 'Xの元の投稿',

    sourcesH: '出典',
    sourcesLead:
      '最終確認日は 2026-12-14 です。それより後のリリースは反映していません。対応する前に、php.net とOSベンダーの情報を確認してください。',
  },
};

/** Wrap dates and CVE numbers so a line never breaks inside one. */
export const nb = (html: string): string =>
  html.replace(/CVE-\d+-\d+|\d{4}-\d{2}-\d{2}/g, '<span class="nb">$&</span>');
