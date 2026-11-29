(function () {
  const path = window.location.pathname

  function truncateTrailingSlashes() {
    const trailingSlashes = /\/{2,}$/
    const pathWithoutSlashes = path.match(trailingSlashes) && path.replace(trailingSlashes, '/')
    if (pathWithoutSlashes) {
      window.location.replace(pathWithoutSlashes)
    }
    return pathWithoutSlashes
  }

  // Remember the language of the page being viewed (from <html lang>, so it works under any
  // subpath). The root redirect page (layouts/alias.html) uses it to pick en/ or ru/.
  function rememberLanguage() {
    const language = document.documentElement.lang
    if (language === 'en' || language === 'ru') {
      try {
        localStorage.setItem('language', language)
      } catch (e) {
        // storage unavailable (private mode etc.) — nothing to remember
      }
    }
  }

  truncateTrailingSlashes() || rememberLanguage()
}())
