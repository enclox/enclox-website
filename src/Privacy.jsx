// The privacy policy, at /privacy/. Google's sign-in screen for the hosted relay links here.

const UPDATED = '28 November 2026'

const PARTS = [
  ['this website', <>
    <p>enclox.com is a static site hosted on GitHub Pages. It sets no cookies and runs no analytics or trackers. GitHub, which serves it, sees your IP address and browser like any web host, under the <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>. Downloads of Enclox come from GitHub too.</p>
  </>],
  ['the hosted relay', <>
    <p>relay.enclox.com connects your node to the internet. When you sign in with GitHub or Google it keeps:</p>
    <ul>
      <li>that provider’s ID for you, your handle and your verified email address (we ask only for your basic profile and email);</li>
      <li>a hash of your session cookie, for 30 days or until you sign out;</li>
      <li>your node’s certificate fingerprint, names and join date, and while it’s online, its address and the app names it reports;</li>
      <li>who may see your private apps: the emails and domains you list, or your company sign-in’s settings;</li>
      <li>for people who sign in to see your private apps, their verified email, for 12 hours. They don’t get an account;</li>
      <li>server logs of connection addresses and errors, to keep it running and stop abuse.</li>
    </ul>
    <p>Traffic to your node is encrypted end to end and passes through unread. Only for apps you’ve made private does the relay end the encryption, to check who’s signing in; it reads the request only to route it and keeps nothing from it. The relay’s own <a href="https://relay.enclox.com/privacy">privacy page</a> lists the same, next to the thing itself.</p>
  </>],
  ['your node', <>
    <p>Enclox runs on your hardware. Your apps, their data and the people who use them stay there; we don’t receive any of it. The node tells the relay only what’s listed above.</p>
  </>],
  ['what we don’t do', <>
    <p>We don’t sell data, show ads, or share it with anyone except as the law requires. Signing in goes through GitHub or Google under their own policies.</p>
  </>],
  ['deleting it', <>
    <p>Removing your node on the relay deletes its record at once. To delete your account, or ask what we hold about you, email <a href="mailto:help@enclox.com">help@enclox.com</a> from the account’s address.</p>
  </>],
]

export default function Privacy() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="../"><img src="../favicon.svg" alt="" width="18" height="18" />[enclox]</a>
        <nav><a href="../">home</a></nav>
      </header>
      <main className="policy">
        <h1>Privacy</h1>
        <p className="lede">What Enclox keeps about you, and why. Updated {UPDATED}.</p>
        {PARTS.map(([title, body], i) => (
          <section key={title}>
            <h2><span>{String(i + 1).padStart(2, '0')}</span>{title}</h2>
            {body}
          </section>
        ))}
      </main>
      <footer>
        <span>[enclox]</span>
        <span><a href="mailto:help@enclox.com">help@enclox.com</a></span>
      </footer>
    </>
  )
}
