export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem("orbit-theme");var d=t?t==="dark":true;document.documentElement.classList.toggle("dark",d);}catch(e){document.documentElement.classList.add("dark");}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
