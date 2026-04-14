'use strict'

const INCREASE_BY_PIX = 50

function onBallClick(elBall) {
    const curDiameter = elBall.offsetWidth
    const newDiameter = curDiameter + INCREASE_BY_PIX
    elBall.style.width = newDiameter + 'px'
    elBall.style.height = newDiameter + 'px'
    elBall.innerText = newDiameter
}