/* Dibujos de los productos y los iconos (no se editan desde el panel) */
var IC={laptop:'<rect x="5" y="5" width="22" height="15" rx="2"/><path d="M2 24h28"/>',phone:'<rect x="10" y="3" width="12" height="26" rx="2.5"/><path d="M14.5 25h3"/>',tablet:'<rect x="5" y="4" width="22" height="24" rx="2.5"/><path d="M14.5 24h3"/>',pad:'<path d="M7 11h18a5 5 0 0 1 5 5v3a4 4 0 0 1-7 2.6L21 20h-10l-2 1.6A4 4 0 0 1 2 19v-3a5 5 0 0 1 5-5z"/><path d="M9 14v4M7 16h4M21 15h.01M24 17h.01"/>'};
var A=function(s){return '<svg viewBox="0 0 120 90" aria-hidden="true">'+s+'</svg>'};
var ART={
 laptop:A('<rect x="28" y="14" width="64" height="42" rx="3"/><path d="M14 64h92l-6 9H20z"/><path class="a" d="M60 36h.01M48 28h24"/>'),
 pc:A('<rect x="14" y="12" width="34" height="64" rx="3"/><circle class="a" cx="31" cy="26" r="5"/><path d="M22 44h18M22 52h18"/><rect x="60" y="20" width="46" height="32" rx="2"/><path d="M83 52v9M72 61h22M58 70h50"/>'),
 aio:A('<rect x="16" y="12" width="88" height="52" rx="3"/><path class="a" d="M16 54h88"/><path d="M60 64v10M44 76h32"/>'),
 printer:A('<rect x="36" y="12" width="48" height="22"/><rect x="18" y="34" width="84" height="30" rx="4"/><rect x="36" y="54" width="48" height="24"/><path class="a" d="M88 44h.01M36 64h48"/>'),
 mfp:A('<path d="M18 26h84v12H18z"/><rect x="18" y="38" width="84" height="28" rx="4"/><rect x="38" y="56" width="44" height="22"/><path class="a" d="M26 32h68M90 48h.01"/>'),
 ink:A('<rect x="38" y="16" width="44" height="58" rx="5"/><path d="M46 16v-4h28v4"/><path class="a" d="M60 34c-8 10-10 14-10 19a10 10 0 0 0 20 0c0-5-2-9-10-19z"/>'),
 ssd:A('<rect x="22" y="22" width="76" height="46" rx="6"/><rect class="a" x="38" y="34" width="26" height="22" rx="2"/><path d="M74 36h14M74 46h14M74 56h14"/>'),
 ram:A('<rect x="10" y="26" width="100" height="30" rx="2"/><path class="a" d="M24 34h14v14H24zM46 34h14v14H46zM68 34h14v14H68z"/><path d="M14 56v8M24 56v8M34 56v8M44 56v8M54 56v8M66 56v8M76 56v8M86 56v8M96 56v8M106 56v8"/>'),
 monitor:A('<rect x="14" y="12" width="92" height="52" rx="3"/><path d="M60 64v9M42 76h36"/><path class="a" d="M24 22h28"/>'),
 kb:A('<rect x="8" y="28" width="104" height="40" rx="5"/><path d="M18 40h4M30 40h4M42 40h4M54 40h4M66 40h4M78 40h4M90 40h4M102 40h.01M18 50h4M30 50h4M42 50h4M54 50h4M66 50h4M78 50h4M90 50h4"/><path class="a" d="M32 60h56"/>'),
 mouse:A('<rect x="42" y="12" width="36" height="62" rx="18"/><path d="M60 12v24M42 36h36"/><path class="a" d="M60 20v8"/>'),
 router:A('<rect x="18" y="48" width="84" height="22" rx="4"/><path d="M32 48L26 18M88 48l6-30"/><path class="a" d="M32 59h.01M44 59h.01M56 59h.01"/>'),
 funda:A('<rect x="36" y="10" width="48" height="70" rx="9"/><rect class="a" x="44" y="18" width="16" height="16" rx="5"/><path d="M52 70h16"/>'),
 cargador:A('<rect x="38" y="14" width="44" height="34" rx="5"/><path d="M50 14v-6M70 14v-6"/><path class="a" d="M60 48v10c0 12 14 8 14 20"/>'),
 cable:A('<rect x="12" y="38" width="16" height="14" rx="2"/><rect x="92" y="38" width="16" height="14" rx="2"/><path class="a" d="M28 45c14 0 14-18 32-18s18 36 32 18"/>')
};
