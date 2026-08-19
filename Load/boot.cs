.window {
    width: 350px;
    position: absolute;

    top: 100px;
    left: 100px;

    background: white;
    border-radius: 12px;

    box-shadow: 0 10px 30px rgba(0,0,0,0.2);

    overflow: hidden;
}

.window-header {
    height: 50px;

    padding: 0 15px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    background: #2563eb;
    color: white;

    cursor: grab;
}

.window-header:active {
    cursor: grabbing;
}

.window-header button {
    border: none;
    background: transparent;
    color: white;

    font-size: 25px;
    cursor: pointer;
}

.window-body {
    padding: 30px;
}