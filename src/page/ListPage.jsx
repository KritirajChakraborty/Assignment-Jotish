import { useState, useRef } from "react";
import UserDetail from "../component/UserDetail";
import useFetch from "../hooks/useFetch";
const ROW_HEIGHT = 300;
const VIEWPORT_HEIGHT = 500;
const BUFFER = 5;

function ListPage() {
  const { data } = useFetch();

  const containerRef = useRef(null);

  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = (e) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const totalHeight = data.length * ROW_HEIGHT;

  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT);

  let startIndex = Math.floor(scrollTop / ROW_HEIGHT);

  startIndex = Math.max(0, startIndex - BUFFER);

  const endIndex = Math.min(
    data.length,
    startIndex + visibleCount + BUFFER * 2,
  );

  const visibleItems = data.slice(startIndex, endIndex);

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      style={{
        height: VIEWPORT_HEIGHT,
        overflowY: "auto",
        paddingTop: 10,
      }}
    >
      <div
        style={{
          height: totalHeight,
          position: "relative",
        }}
      >
        {visibleItems.map((user, i) => {
          const index = startIndex + i;

          const top = index * ROW_HEIGHT;

          return (
            <div
              key={index}
              style={{
                position: "absolute",
                top: top,
                left: 0,
                width: "100%",
                padding: 20,
              }}
            >
              <UserDetail user={user} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListPage;
