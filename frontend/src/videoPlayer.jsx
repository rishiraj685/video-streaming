
import React, { useRef, useEffect, useState } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";

export const VideoPlayer = ({ options, onReady }) => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [qualities, setQualities] = useState([]);
  const [selectedQuality, setSelectedQuality] = useState("Auto");

  useEffect(() => {
    if (!videoRef.current || playerRef.current) return;

    const videoElement = document.createElement("video-js");
    videoElement.classList.add("vjs-big-play-centered");
    videoRef.current.appendChild(videoElement);

    const player = videojs(videoElement, options, () => {
      console.log("Player is ready");
      onReady?.(player);

      const qualityLevels = player.qualityLevels?.();

      if (!qualityLevels) {
        console.error("Quality Levels API not available");
        return;
      }

      const updateQualities = () => {
        const levels = [];

        for (let i = 0; i < qualityLevels.length; i++) {
          const level = qualityLevels[i];

          levels.push({
            index: i,
            height: level.height
          });
        }

        setQualities(levels);
      };

      qualityLevels.on("addqualitylevel", updateQualities);
      updateQualities();
    });

    playerRef.current = player;

    return () => {
      if (player && !player.isDisposed()) {
        player.dispose();
      }
      playerRef.current = null;
    };
  }, []);

  const changeQuality = (value) => {
    setSelectedQuality(value);

    const player = playerRef.current;
    if (!player) return;

    const levels = player.qualityLevels?.();
    if (!levels) return;

    for (let i = 0; i < levels.length; i++) {
      levels[i].enabled =
        value === "Auto" ||
        levels[i].height === Number(value);
    }
  };

  return (
    <div style={{ width: "600px", maxWidth: "100%" }}>
      <div data-vjs-player>
        <div ref={videoRef} />
      </div>

      <div style={{ marginTop: "12px" }}>
        <label htmlFor="quality">Video Quality: </label>

        <select
          id="quality"
          value={selectedQuality}
          onChange={(e) => changeQuality(e.target.value)}
        >
          <option value="Auto">Auto</option>

          {qualities.map((quality) => (
            <option key={quality.index} value={quality.height}>
              {quality.height}p
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default VideoPlayer;
