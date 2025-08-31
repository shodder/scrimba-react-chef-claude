
import ChefIcon from "/public/images/chef-claude-icon.png"

export default function Header() {
    return (
        <header className="header-container">
            <img className="header-image" src={ChefIcon} />
            <h1 className="header-title">Chef Claude</h1>
        </header>
    )
}