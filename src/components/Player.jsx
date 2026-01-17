import React from "react";

const Player = () => (
  <div className="bg-white flex items-start justify-center [grid-area:play] w-full">
    <iframe
      id="player"
      src="https://streaminghd.co/user/colombialatinm"
      width="100%"
      title="Radio Colombia Latin Music"
      allow="autoplay"
      style={{ border: "none" }}
    ></iframe>
  </div>
);

export default Player;
