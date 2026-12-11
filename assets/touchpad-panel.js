function initializeTouchpad() {
  const pad = pageContent.querySelector('#touchpad');
  if (!pad) return;
  const pointers = new Map();
  let singleMovedDistance = 0;
  let twoFingerMovedDistance = 0;
  let moveFrame = null;
  let pendingX = 0;
  let pendingY = 0;
  let pendingWheel = 0;
  let scrollFrame = null;
  let previousCentroid = null;
  let previousSpread = null;
  let gestureMode = 'none';
  let singleDragActive = false;
  let firstTapAt = 0;
  let dragCandidate = false;
  pad.addEventListener('pointerdown', event => {
    if (pointers.size >= 2) return;
    if (firstTapAt > 0 && performance.now() - firstTapAt > 260) {
      firstTapAt = 0;
      dragCandidate = false;
    }
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY });
    pad.setPointerCapture(event.pointerId);
    if (pointers.size === 1) {
      singleMovedDistance = 0;
      gestureMode = 'one';
      singleDragActive = false;
      dragCandidate = firstTapAt > 0 && performance.now() - firstTapAt <= 260;
    } else {
      twoFingerMovedDistance = 0;
      gestureMode = 'two';
      previousCentroid = getCentroid();
      previousSpread = getPointerSpread();
    }
  });
  pad.addEventListener('pointermove', event => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    event.preventDefault();
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (pointers.size === 1) {
      singleMovedDistance += Math.abs(dx) + Math.abs(dy);
      if (dragCandidate && singleMovedDistance >= 8) {
        dragCandidate = false;
        singleDragActive = true;
        sendMouseCommand('P,1');
      }
      pendingX += Math.round(dx * 1.6);
      pendingY += Math.round(dy * 1.6);
      if (!moveFrame) {
        moveFrame = requestAnimationFrame(() => {
          moveFrame = null;
          while (pendingX !== 0 || pendingY !== 0) {
            const sendX = Math.max(-127, Math.min(127, pendingX));
            const sendY = Math.max(-127, Math.min(127, pendingY));
            pendingX -= sendX;
            pendingY -= sendY;
            if (sendX !== 0 || sendY !== 0) sendMouseCommand(`M,${sendX},${sendY}`);
          }
        });
      }
    } else if (pointers.size === 2) {
      const centroid = getCentroid();
      const spread = getPointerSpread();
      if (previousSpread !== null && spread !== null && Math.abs(spread - previousSpread) > 6) {
        twoFingerMovedDistance += Math.abs(spread - previousSpread);
      }
      previousSpread = spread;
      if (previousCentroid) {
        const scrollDx = centroid.x - previousCentroid.x;
        const scrollDy = centroid.y - previousCentroid.y;
        twoFingerMovedDistance += Math.abs(scrollDx) + Math.abs(scrollDy);
        pendingWheel -= Math.round(scrollDy * 0.8);
        if (!scrollFrame) {
          scrollFrame = requestAnimationFrame(() => {
            scrollFrame = null;
            while (pendingWheel !== 0) {
              const wheel = Math.max(-127, Math.min(127, pendingWheel));
              pendingWheel -= wheel;
              sendMouseCommand(`W,${wheel}`);
            }
          });
        }
      }
      previousCentroid = centroid;
    }
  });
  function finishPointer(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    if (gestureMode === 'one' && pointers.size === 1) {
      if (singleDragActive) {
        sendMouseCommand('R,1');
      } else if (event.type !== 'pointercancel') {
        if (singleMovedDistance < 8) {
          if (dragCandidate) {
            firstTapAt = 0;
            dragCandidate = false;
          } else {
            firstTapAt = performance.now();
          }
          sendMouseCommand('C,1');
        }
      }
      singleDragActive = false;
    }
    if (gestureMode === 'two' && twoFingerMovedDistance < 12 && event.type !== 'pointercancel') {
      sendMouseCommand('C,2');
      pointers.clear();
    } else if (gestureMode === 'two') {
      pointers.clear();
    }
    pointers.delete(event.pointerId);
    if (pointers.size === 0) gestureMode = 'none';
    previousCentroid = pointers.size === 2 ? getCentroid() : null;
    previousSpread = pointers.size === 2 ? getPointerSpread() : null;
  }
  pad.addEventListener('pointerup', finishPointer);
  pad.addEventListener('pointercancel', finishPointer);
  pad.addEventListener('contextmenu', event => event.preventDefault());
  function getCentroid() {
    const active = Array.from(pointers.values()).slice(0, 2);
    if (active.length === 0) return null;
    return {
      x: active.reduce((sum, pointer) => sum + pointer.x, 0) / active.length,
      y: active.reduce((sum, pointer) => sum + pointer.y, 0) / active.length,
    };
  }
  function getPointerSpread() {
    const active = Array.from(pointers.values()).slice(0, 2);
    if (active.length !== 2) return null;
    return Math.hypot(active[0].x - active[1].x, active[0].y - active[1].y);
  }
  const pressedButtons = new Set();
  pageContent.querySelectorAll('[data-mouse-button]').forEach(button => {
    const buttonCode = button.dataset.mouseButton;
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      if (!pressedButtons.has(event.pointerId)) {
        pressedButtons.add(event.pointerId);
        button.classList.add('pressed');
        sendMouseCommand(`P,${buttonCode}`);
      }
    });
    const release = event => {
      if (!pressedButtons.has(event.pointerId)) return;
      pressedButtons.delete(event.pointerId);
      button.classList.remove('pressed');
      sendMouseCommand(`R,${buttonCode}`);
    };
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });

  const scrollHolds = new Map();
  pageContent.querySelectorAll('[data-scroll-hold="true"]').forEach(button => {
    const stop = () => {
      const hold = scrollHolds.get(button);
      if (!hold) return;
      clearInterval(hold.timer);
      scrollHolds.delete(button);
      button.classList.remove('pressed');
    };

    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      stop();
      const command = button.dataset.mouse;
      sendMouseCommand(command);
      const timer = setInterval(() => {
        sendMouseCommand(command);
      }, 70);
      scrollHolds.set(button, { pointerId: event.pointerId, timer });
      button.classList.add('pressed');
    });

    button.addEventListener('pointerup', stop);
    button.addEventListener('pointercancel', stop);
    button.addEventListener('lostpointercapture', stop);
  });
}
