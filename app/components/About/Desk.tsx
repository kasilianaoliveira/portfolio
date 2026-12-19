export function Desk() {
  return (
    <svg
      className="reveal w-full max-w-[370px] justify-self-center bg-[radial-gradient(ellipse,#6725ad44,transparent_70%)] tablet:max-w-none"
      aria-hidden="true"
      viewBox="0 0 160 112"
      shapeRendering="crispEdges"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#251352" />
          <stop offset=".6" stopColor="#8346bd" />
          <stop offset="1" stopColor="#fb90bb" />
        </linearGradient>
        <path id="star" d="M0 -2h1v2h2v1h-2v2h-1v-2h-2v-1h2z" />
      </defs>
      {/* Janela */}
      <path fill="#43276a" d="M52 5h92v76H52z" />
      <path fill="url(#sky)" d="M55 8h86v68H55z" />
      <path
        fill="#ffdfae"
        d="M118 15h5v2h-4v2h-2v7h2v2h7v-2h2v-3h1v6h-2v2h-3v1h-7v-2h-3v-3h-2v-7h2v-3h4z"
      />
      <g fill="#ffe3f7">
        <use
          className="motion-safe:animate-star even:[animation-delay:-1.5s]"
          href="#star"
          x="72"
          y="19"
        />
        <use
          className="motion-safe:animate-star even:[animation-delay:-1.5s]"
          href="#star"
          x="106"
          y="36"
        />
        <use
          className="motion-safe:animate-star even:[animation-delay:-1.5s]"
          href="#star"
          x="135"
          y="18"
        />
        <path d="M61 12h1v1h-1zM80 26h1v1h-1zM104 13h1v1h-1zM86 14h1v1h-1zM109 22h1v1h-1zM134 37h1v1h-1zM127 44h1v1h-1z" />
      </g>
      <path
        fill="#f8adff"
        opacity=".55"
        d="M62 30h13v1H62zM104 43h13v1h-13zM123 40h18v2h-18zM116 42h12v1h-12z"
      />
      <path
        fill="#683d99"
        d="M55 56h23v-5h8v3h23v-2h6v-3h5v-2h6v3h4v3h11v19H55z"
      />
      <path
        fill="#372060"
        d="M55 65h44v-9h12v6h4v-4h10v-5h4v-5h1v5h4v8h7v15H55z"
      />
      <path
        fill="#ffb7b9"
        d="M106 59h2v2h-2zM117 62h2v2h-2zM121 62h2v2h-2zM128 56h2v2h-2zM128 61h2v2h-2zM136 65h2v2h-2z"
      />
      <path fill="#261339" d="M94 8h4v67h-4zM55 68h86v9H55zM47 76h102v5H47z" />
      <path fill="#a36ad4" d="M47 75h102v2H47zM94 8h1v22h-1z" />
      {/* Mesa e monitor */}
      <path fill="#4c296f" d="M4 91h152v7H4zM16 98h7v12h-7zM137 98h7v12h-7z" />
      <path fill="#a369c7" d="M4 91h152v2H4z" />
      <path
        fill="#7444a1"
        d="M37 30h62v3h3v43h-3v3H78v8h8v4H50v-4h8v-8H37v-3h-3V33h3z"
      />
      <path fill="#d8adfc" d="M37 30h57v2H37zM34 33h2v41h-2zM50 87h30v1H50z" />
      <path fill="#b587e4" d="M36 32h59v44H36z" />
      <path fill="#201136" d="M40 36h51v34H40zM43 72h12v2H43z" />
      <path fill="#704198" d="M40 36h51v2H42v32h-2zM58 79h20v3H58z" />
      <path
        fill="#8ef2d0"
        d="M87 72h3v2h-3zM47 43h8v2h-8zM51 51h16v2H51zM47 59h9v2h-9z"
      />
      <path
        fill="#fc92cf"
        d="M57 43h17v2H57zM51 47h11v2H51zM55 55h13v2H55zM58 59h5v2h-5z"
      />
      <path fill="#d9bdff" d="M64 47h14v2H64zM69 51h12v2H69zM70 55h6v2h-6z" />
      <path
        className="motion-safe:animate-cursor"
        fill="#fff"
        d="M65 59h3v2h-3z"
      />
      <path fill="#cea2f8" d="M39 89h48v2h3v3H36v-3h3z" />
      <path stroke="#87569e" strokeDasharray="3 1" d="M40 91h45M38 93h50" />
      {/* Planta e café */}
      <path
        fill="#58b5aa"
        d="M19 78V66h-3v-8h4v3h2v11h2v-6h3v-3h5v5h-3v4h-4v6zM18 77h-4v-3h-4v-7h4v3h3v3h1z"
      />
      <path fill="#87ebcd" d="M16 58h2v7h-2zM24 66h3v4h-3zM10 67h2v5h-2z" />
      <path fill="#ba689d" d="M12 77h16v4h-2v10H14V81h-2z" />
      <path fill="#ffc0b1" d="M12 77h16v2H12zM15 81h3v8h-3z" />
      <path fill="#f8adba" d="M106 78h15v2h6v8h-6v3h-13v-2h-2z" />
      <path fill="#35193e" d="M121 82h4v4h-4zM108 79h11v2h-11z" />
      <path fill="#ffdee2" d="M107 82h3v6h-3z" />
      <g fill="#f9dbff" className="motion-safe:animate-steam">
        <path d="M110 75v-4h-2v-4h2v-3h1v4h-2v2h2v5z" />
        <path d="M116 74v-3h2v-4h-1v3h-2v4z" />
      </g>
    </svg>
  );
}
