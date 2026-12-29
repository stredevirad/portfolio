// Pull requests merged into other people's projects. Both counts come from this list; never type them by hand.
export interface MergedProject {
  name: string;
  about: string;
  repo: string;
  prs: { n: number; text: string }[];
}

export const merged: MergedProject[] = [
  {
    name: 'CVE Binary Tool',
    about: 'OpenSSF · security scanner',
    repo: 'ossf/cve-bin-tool',
    prs: [
      { n: 6462, text: 'Raised the regular files unpacked from an Alpine Linux image from 11 to 84 of 84, by skipping a refused archive entry instead of quitting.' },
      { n: 6460, text: 'Matched Debian package names that include an architecture, so a Debian 12 scan reports 18 vulnerable products instead of 16.' },
      { n: 6238, text: 'Read composer.lock as UTF-8, which fixed a crash when scanning PHP projects on Windows.' },
    ],
  },
  {
    name: 'libtorrent',
    about: 'BitTorrent library',
    repo: 'arvidn/libtorrent',
    prs: [{ n: 9463, text: 'Added a SHA-256 check to the Python wheel build, so a changed Boost download stops the build.' }],
  },
  {
    name: 'PyBaMM',
    about: 'battery simulation',
    repo: 'pybamm-team/PyBaMM',
    prs: [{ n: 6227, text: 'Stopped two parameters that differ only in their post-processing from sharing one cached result.' }],
  },
  {
    name: 'pvlib',
    about: 'solar energy modelling',
    repo: 'pvlib/pvlib-python',
    prs: [{ n: 2999, text: 'One missing value no longer fails a whole array in the single diode functions.' }],
  },
  {
    name: 'Open-MSS',
    about: 'flight planning for atmospheric research',
    repo: 'Open-MSS/MSS',
    prs: [
      { n: 3417, text: 'Fixed a relative humidity formula that read above 100% in saturated air.' },
      { n: 3425, text: 'Made map projection codes match exactly, so partial codes are no longer accepted.' },
      { n: 3430, text: 'Fixed the config editor, which skipped its warning about placeholder values and could save a file twice.' },
      { n: 3435, text: 'Kept the config editor’s warning about unsaved changes after an export or a failed save.' },
      { n: 3436, text: 'Kept the config editor open, with its changes, when its closing question is dismissed.' },
      { n: 3439, text: 'Fixed an error in the linear view after “remove” and in automatic plots.' },
      { n: 3440, text: 'Stopped the merge dialog from skipping waypoints of the server’s flight track.' },
    ],
  },
  {
    name: 'toqito',
    about: 'quantum information',
    repo: 'vprusso/toqito',
    prs: [
      { n: 2217, text: 'Fixed a wrong value in channel distinguishability when a channel’s input and output sizes differ.' },
      { n: 2219, text: 'Corrected integral relative entropy for matrices whose trace isn’t one.' },
      { n: 2221, text: 'Let state distinguishability accept vectors and density matrices of the same system in one list.' },
      { n: 2107, text: 'Made brauer() work for p_val=1, where it used to raise an error.' },
    ],
  },
  {
    name: 'RADIS',
    about: 'infrared spectra',
    repo: 'radis/radis',
    prs: [
      { n: 1085, text: 'Set the refractive index of air to 1 below 300 nm for NumPy scalars too.' },
      { n: 1105, text: 'Made the wavelength conversions between air and vacuum work for 2-D arrays.' },
    ],
  },
  {
    name: 'Sentence Transformers',
    about: 'Hugging Face · text and image embeddings',
    repo: 'huggingface/sentence-transformers',
    prs: [
      { n: 4788, text: 'Stopped the no-duplicates samplers from putting the same tensor image in one batch twice.' },
      { n: 4789, text: 'Fixed trainers that couldn’t be created for text datasets in NumPy format.' },
    ],
  },
  {
    name: 'FastMCP',
    about: 'Prefect · framework for MCP servers',
    repo: 'PrefectHQ/fastmcp',
    prs: [{ n: 7987, text: 'Let partial functions with postponed type annotations be registered as tools, prompts and resource templates.' }],
  },
  {
    name: 'mitmproxy',
    about: 'HTTPS proxy',
    repo: 'mitmproxy/mitmproxy',
    prs: [{ n: 8739, text: 'Fixed the DNS view, which couldn’t read DNS-over-HTTPS messages.' }],
  },
  {
    name: 'pikepdf',
    about: 'PDF library',
    repo: 'pikepdf/pikepdf',
    prs: [{ n: 800, text: 'Added a SHA-256 check to the release builds, so a changed qpdf download stops the build.' }],
  },
  {
    name: 'Artemis',
    about: 'CERT Polska · security scanner',
    repo: 'CERT-Polska/Artemis',
    prs: [{ n: 3786, text: 'Fixed an error on web pages that declare a character set Python can’t decode.' }],
  },
];

export const mergedCount = merged.reduce((sum, p) => sum + p.prs.length, 0);
export const projectCount = merged.length;
export const prUrl = (repo: string, n: number) => `https://github.com/${repo}/pull/${n}`;
