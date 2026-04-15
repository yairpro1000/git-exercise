'use strict'

const INCREASE_BY_PIX = 50

function onBallClick(elBall) {
    const curDiameter = elBall.offsetWidth
    var newDiameter = curDiameter + INCREASE_BY_PIX

    if (newDiameter > 400) newDiameter = 100
    
    elBall.style.width = newDiameter + 'px'
    elBall.style.height = newDiameter + 'px'
    elBall.querySelector('h2').innerText = newDiameter
}