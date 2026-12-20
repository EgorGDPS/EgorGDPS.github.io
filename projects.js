const icons = {
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 5h4M11 19h2',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 terminal:'M4 5l7 7-7 7m8 0h8',
 battery:'M2 6h17v12H2zM22 10v4M11 9l-3 4h5l-3 3',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 game:'M7 6h10q4 0 5 11 0 5-6-1H8q-6 6-6 1Q3 6 7 6M6 11h4m-2-2v4m7-1h.1m2-2h.1'
}
// Repository, title, category, icon, status, description
const projects = [
 ['linux-mt6993-vivo-x300pro','Linux on vivo X300 Pro','Linux','phone','Active','Bringing mainline Linux to the vivo X300 Pro, powered by the MediaTek Dimensity 9500.'],
 ['uniLoader-mt6993','uniLoader for MT6993','Boot','chip','Active','A uniLoader fork with boot profiles for the vivo X300 Pro and other MT6993 devices.'],
 ['linux-mt6993','Linux for MT6993','Linux','layers','Active','Shared kernel patches and an overlay for bringing up Linux on Dimensity 9500 hardware.'],
 ['mt6379-fg-bypass-vivo-x300pro','MT6379 battery monitor','Android','battery','Active','A Magisk module and diagnostic app that use the power chip to read battery data when the phone’s fuel gauge fails.'],
 ['VivoX300ProOrangeFox-recovery','OrangeFox Recovery','Android','phone','Active','A custom Android recovery build for the vivo X300 Pro.'],
 ['sunmip2unlock','SUNMI P2 unlock','Android','chip','Finished','Firmware for unlocking the SUNMI P2 terminal.'],
 ['gui-for-adb','ADB GUI','Python','terminal','Finished','A desktop interface for Android Debug Bridge built with Python and Tkinter.'],
 ['color-game','Color Game','Python','game','Finished','A small desktop color game built with Tkinter.']
]
const colors = {Linux:'#bf9aff',Boot:'#72dbd5',Android:'#93dfa3',Python:'#ffbc81'}
const svg = path => `<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`
const grid = document.querySelector('#projects')
grid.innerHTML = projects.map(([repo,title,type,icon,status,description]) => `
<article data-type="${type}" style="--accent:${colors[type]}">
<a href="https://github.com/EgorGDPS/${repo}">
<div class="top"><span class="icon">${svg(icons[icon])}</span><span class="badge ${status}">${status}</span>${svg('M6 18L18 6M7 6h11v11')}</div>
<h3>${title}</h3><p>${description}</p><small>${type} / ${repo}</small></a></article>`).join('')
const nav = document.querySelector('nav')
for(const category of ['All','Linux','Boot','Android','Python']){
 const button = document.createElement('button')
 button.textContent = category
 button.onclick = () => {
  for(const item of nav.children) item.setAttribute('aria-pressed',item===button)
  for(const card of grid.children) card.hidden = category!=='All' && card.dataset.type!==category
 }
 nav.append(button)
}
nav.firstChild.click()
