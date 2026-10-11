import React, { useState } from "react";
import { Button } from "react-bootstrap";
import "./Translator.css";
import lang from "../assets/images/lang.jfif";
import { TransApp } from "./TransApp";

export const Translator = () => {
  const [app, showApp] = useState(false);
  const setOpen = () => {
    showApp(!app);
  };

  return (
    <>
      <div className="translator-container">
        {!app && (
          <>
            {" "}
            <img
              className="translator-image"
              src={lang}
              alt="Language translation"
            />
            <div className="translator-content">
              <h2 className="trans-heading">Transnova Translator App</h2>

              <Button
                className="trans-start"
                variant="primary"
                onClick={setOpen}
              >
                Start
              </Button>
            </div>
          </>
        )}
        {app && <TransApp show={setOpen} />}
      </div>
    </>
  );
};
