import { MoonOutline, SunnyOutline } from "react-ionicons";

function Header({
  handleToggleThemeIcon,
  toggleThemeIcon,
  lightMode,
  darkMode,
}) {
  return (
    <header>
      <div className="header">
        <h1>Where in the world?</h1>

        <button className="mode-switch-btn" onClick={handleToggleThemeIcon}>
          {toggleThemeIcon ? (
            <div className="mode" onClick={darkMode}>
              <span>
                <MoonOutline
                  color={"#00000"}
                  title={"switch-to-dark-mode"}
                  height="20px"
                  width="20px"
                />
              </span>
              <h2> Dark Mode</h2>
            </div>
          ) : (
            <div className="mode" onClick={lightMode}>
              <span>
                <SunnyOutline
                  color={"#00000"}
                  title={"switch-to-light-mode"}
                  height="20px"
                  width="20px"
                />
              </span>
              <h2>Light Mode</h2>
            </div>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
