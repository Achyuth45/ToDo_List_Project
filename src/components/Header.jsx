import {
  FaClipboardList
} from "react-icons/fa";

import "../Style/header.css";

const Header = () => {

  return (

    <div className="header">

      <div className="logo-box">

        <FaClipboardList className="logo-icon" />

      </div>

      <h1>
        Smart Todo App
      </h1>

      <p>
        Organize your daily workflow efficiently
      </p>

    </div>

  );
};

export default Header;