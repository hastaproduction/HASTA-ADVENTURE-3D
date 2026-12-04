
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #101820;
  color: white;
  overflow: hidden;
}

#game {
  width: 100%;
  height: 100vh;
  position: relative;
  display: none;
}

#loading {
  position: fixed;
  inset: 0;
  background: #101820;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  z-index: 10;
}

#loading h1 {
  color: #00e676;
  font-size: 27px;
  margin-bottom: 15px;
}

#loading p {
  color: #ccc;
}

header {
  position: absolute;
  top: 15px;
  left: 15px;
  right: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 2;
}

header h2 {
  font-size: 16px;
  color: #00e676;
}

#status {
  background: #17242c;
  padding: 8px 12px;
  border-radius: 20px;
}

#mission {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 85%;
  max-width: 350px;
  padding: 25px;
  text-align: center;
  background: rgba(0, 0, 0, 0.85);
  border: 1px solid #00e676;
  border-radius: 15px;
  z-index: 3;
}

#mission h3 {
  color: #00e676;
  margin-bottom: 12px;
}

#mission p {
  line-height: 1.5;
  margin-bottom: 20px;
}

button {
  border: none;
  border-radius: 10px;
  padding: 14px 22px;
  background: #00c853;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

#controls {
  position: absolute;
  bottom: 25px;
  left: 20px;
  right: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 2;
}

#joystick {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: rgba(255,255,255,0.18);
  border: 2px solid rgba(255,255,255,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  touch-action: none;
}

#stick {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #00e676;
}

#jumpButton {
  width: 85px;
  height: 85px;
  border-radius: 50%;
  background: #ff5722;
}

canvas {
  display: block;
  position: absolute;
  inset: 0;
  z-index: 0;
  }
  
