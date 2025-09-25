import React, { useEffect, useState } from "react";
import { useRef } from "react"
import { Virtualizer } from "virtua"

const options = Array.from({ length: 1000 }, (_, i) => `Option ${i + 1}`);

export const Reproduction = () => {
  const [rerenderCount, rerender] = useState(0)

  const emptyRef = useRef(null);

  const renderOption = (index: number) => {
    return <div key={index} style={{ height: 30, borderBottom: '1px solid #ccc' }}>
      {options[index]}
    </div>
  }

  useEffect(() => {
    const interval = setInterval(() => {
      rerender(v => v + 1)
    }, 500)

    return () => clearInterval(interval)
  }, [])
  
  if(rerenderCount % 2 === 0) {
    return (
      <Virtualizer
        scrollRef={emptyRef}
        count={options.length}
      >
        {renderOption}
      </Virtualizer>
    )
  } else {
    return <div>Nothing to see here</div>
  }
}
