// Forsíða: uppfærir titil síðunnar eftir tungumáli.
// Allur texti með data-i18n="..." er þýddur sjálfkrafa úr translations/en.json og is.json.
class IntroPage {
  constructor() {
    this.init();
  }

  async init() {
    if (typeof i18n !== 'undefined') {
      await i18n.init();
      i18n.onChange(() => this.updateContent());
      this.updateContent();
    }
  }

  updateContent() {
    if (typeof i18n === 'undefined') return;
    const lang = i18n.getLang();
    document.title = lang === 'is'
      ? 'Þórunn Dís Halldórsdóttir – Myndlistarmaður'
      : 'Þórunn Dís Halldórsdóttir – Artist';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new IntroPage();
});
