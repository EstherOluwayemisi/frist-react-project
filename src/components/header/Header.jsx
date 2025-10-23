import "./Header.css";
const Header = () => {
  return (
    <>
    <h1>List</h1>
    <ul className="list-group">
      <li className="list-group-item">An item</li>
      <li className="list-group-item">A second item</li>
      <li className="list-group-item">A third item</li>
      <li className="list-group-item">A fourth item</li>
      <li className="list-group-item">And a fifth one</li>
    </ul>

    <div>
    <p className="header">Hi there,</p>
    <h2 className="header-name">Morgan Oakley(@Morgan)</h2>
  </div>
    </>
    
  );
};
export default Header;
