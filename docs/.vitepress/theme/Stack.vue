<template>
<svg class="stack" viewBox="0 0 560 510" aria-hidden="true" fill="none">
  <defs>
    <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" fill="#9baea3"/></pattern>
    <radialGradient id="fade"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <mask id="veil"><ellipse cx="280" cy="255" rx="310" ry="295" fill="url(#fade)"/></mask>
    <linearGradient id="metal"><stop stop-color="#344b41"/><stop offset=".48" stop-color="#142c21"/><stop offset=".52" stop-color="#061812"/><stop offset="1" stop-color="#30483e"/></linearGradient>
    <linearGradient id="green" x2=".8" y2=".8"><stop stop-color="#d6ffd5"/><stop offset=".6" stop-color="#73efa3"/><stop offset="1" stop-color="#22c675"/></linearGradient>
    <linearGradient id="glass" x2=".5" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#def8e8" stop-opacity=".92"/></linearGradient>
    <linearGradient id="edge"><stop stop-color="#bce6cc"/><stop offset=".48" stop-color="#ecfff4"/><stop offset=".52" stop-color="#a2d8bd"/><stop offset="1" stop-color="#cbf5db"/></linearGradient>
    <filter id="blur" x="-50%" y="-70%" width="200%" height="240%"><feGaussianBlur stdDeviation="17"/></filter>
    <rect id="plate" x="-116" y="-116" width="232" height="232" rx="23" transform="matrix(.88 .48 -.88 .48 0 0)"/>
    <g id="trace" stroke="currentColor" stroke-width="1.1">
      <path d="M-150 0h45l20 -11h40M-134 16h46l24 -13h30M-120 32h48l22 -12h26M-129 -16h30l19 -11h42"/>
      <circle cx="-150" r="3"/><circle cx="-137" cy="16" r="3"/><circle cx="-123" cy="32" r="3"/><circle cx="-132" cy="-16" r="3"/>
    </g>
  </defs>
  <rect width="560" height="510" fill="url(#dots)" mask="url(#veil)"/>
  <g stroke="#94ac9d" stroke-width=".9">
    <path d="m34 315 445-242M78 73l448 243M34 195l445 243M78 437l448-243" stroke-dasharray="4 5"/>
    <path v-for="[x,y] in [[62,123],[476,52],[493,396],[85,419],[34,260],[524,250]]" :key="x" :transform="'translate('+x+' '+y+')'" d="M-6 0H6M0 -6V6"/>
  </g>
  <g transform="translate(280 350)">
    <use href="#plate" y="28" fill="#143c26" opacity=".27" filter="url(#blur)"/>
    <use v-for="i in 21" :key="i" href="#plate" :y="22-i" fill="url(#metal)" stroke="url(#metal)"/>
    <use href="#plate" fill="#233c31" stroke="#527361"/>
    <use href="#plate" transform="scale(.94)" stroke="#789786"/>
    <g v-for="side in [1,-1]" :key="side" :transform="'scale('+side+' 1)'">
      <use href="#trace" color="#80c8a3"/><use href="#trace" color="#80c8a3" transform="scale(.75 -1) translate(4 -39)"/>
      <path v-for="i in 12" :key="i" :d="'M'+(58+i*7)+' '+(91-i*3.82)+'v7'" stroke="#729180" stroke-width="2"/>
    </g>
    <circle v-for="i in 3" :key="i" :cx="-164+10*i" :cy="35+5.5*i" r="2.4" fill="#72ffa1"/>
  </g>
  <path d="M100 146v207M460 146v207M280 222v235" stroke="#327c59" stroke-dasharray="4 5"/>
  <g transform="translate(280 242)">
    <use href="#plate" y="31" fill="#17b764" opacity=".34" filter="url(#blur)"/>
    <use v-for="i in 14" :key="i" href="#plate" :y="15-i" fill="#1eb767" stroke="#0d9f57"/>
    <use href="#plate" fill="url(#green)" stroke="#219256"/>
    <use href="#plate" transform="scale(.94)" stroke="#daffdf"/>
    <g v-for="side in [1,-1]" :key="side" :transform="'scale('+side+' 1)'"><use href="#trace" color="#177747"/><use href="#trace" color="#177747" transform="scale(.75 -1) translate(4 -39)"/></g>
    <use href="#plate" transform="scale(.37)" stroke="#168149" fill="#69df94"/>
  </g>
  <g transform="translate(280 133)">
    <use href="#plate" y="36" fill="#015e36" opacity=".22" filter="url(#blur)"/>
    <use href="#plate" y="17" fill="url(#edge)" stroke="#559375"/>
    <use v-for="i in 16" :key="i" href="#plate" :y="17-i" fill="url(#edge)" stroke="url(#edge)"/>
    <use href="#plate" fill="url(#glass)" stroke="#78a68c"/>
    <use href="#plate" transform="scale(.94)" stroke="white" stroke-width="2"/>
    <g transform="matrix(.88 .48 -.88 .48 0 0)" stroke-linecap="round" stroke-linejoin="round" stroke-width="14">
      <path d="M-37 -32 -69 0 -37 32M37 -32 69 0 37 32" stroke="#133f2e"/>
      <path d="M14 -49 -14 49" stroke="#139358"/>
      <circle v-for="[x,y] in [[-92,-92],[92,92],[-92,92],[92,-92]]" :key="x+'-'+y" :cx="x" :cy="y" r="4" fill="#a0cdb5"/>
    </g>
  </g>
</svg>
</template>
