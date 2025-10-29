import{j as e}from"./jsx-runtime.D_zvdyIk.js";import{r as i}from"./index.Cd_vQiNd.js";import{B as s}from"./Button.BCdmN_H3.js";import{u as m}from"./useAuth.BsxlMGUH.js";import{t as h}from"./performance.DluetcHD.js";import"./utils.1DhHGEzT.js";function j({logoSrc:d="/logo_cod.png"}){const{user:t}=m(),[o,c]=i.useState(!1),[a,n]=i.useState(!1);i.useEffect(()=>{const r=h(()=>{c(window.scrollY>50)},100);return window.addEventListener("scroll",r,{passive:!0}),()=>{window.removeEventListener("scroll",r)}},[]);const l=[{label:"Inicio",href:"/"},{label:"Recursos",href:"/recursos"},{label:"Calendario",href:"/calendario"},{label:"Repositorios",href:"/repositorios"},{label:"Comunidad",href:"/comunidad"}];return e.jsxs("div",{className:"fixed top-0 left-0 right-0 z-50 px-4 md:px-6",children:[e.jsxs("header",{className:`header-container relative ${o?"scrolled":""}`,children:[e.jsx("div",{className:"absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300",style:{background:"linear-gradient(135deg, rgba(155, 35, 234, 0.15) 0%, rgba(251, 61, 255, 0.15) 50%, rgba(255, 33, 100, 0.15) 100%)",padding:"1px",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude",opacity:o?1:.7}}),e.jsx("div",{className:"absolute inset-0 -z-10 rounded-[inherit] pointer-events-none transition-shadow duration-300",style:{boxShadow:o?"0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(155, 35, 234, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)":"0 4px 24px rgba(0, 0, 0, 0.3), 0 2px 12px rgba(155, 35, 234, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.03)"}}),e.jsxs("div",{className:"max-w-7xl mx-auto h-full flex items-center justify-between relative z-10",children:[e.jsxs("a",{href:"/",className:"flex items-center gap-2 md:gap-3 z-10 header-logo",children:[e.jsx("img",{src:d,alt:"Coders & Co.",className:"header-logo-img"}),e.jsx("span",{className:"hidden sm:block font-black bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] bg-clip-text text-transparent header-logo-text",children:"Coders & Co."})]}),e.jsx("nav",{className:"hidden lg:flex items-center gap-8",children:l.map(r=>e.jsxs("a",{href:r.href,className:"text-[var(--color-text-primary)] hover:text-[var(--color-primary)] font-medium relative group nav-link",children:[r.label,e.jsx("span",{className:"absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] group-hover:w-full transition-all duration-300"})]},r.href))}),e.jsx("div",{className:"hidden lg:flex items-center gap-3",children:t?e.jsx("a",{href:"/profile",children:e.jsx(s,{variant:"primary",size:"sm",children:e.jsxs("span",{className:"flex items-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})}),"Mi Perfil"]})})}):e.jsxs(e.Fragment,{children:[e.jsx("a",{href:"/login",children:e.jsx(s,{variant:"ghost",size:"sm",children:"Iniciar Sesión"})}),e.jsx("a",{href:"/register",children:e.jsx(s,{variant:"primary",size:"sm",children:"Registrarse"})})]})}),e.jsx("button",{className:"lg:hidden text-[var(--color-text-primary)] p-2 rounded-full hover:bg-[var(--color-base-200)] transition-colors mobile-menu-btn",onClick:()=>n(!a),"aria-label":"Toggle menu",children:e.jsx("svg",{className:"w-6 h-6",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",viewBox:"0 0 24 24",stroke:"currentColor",children:a?e.jsx("path",{d:"M6 18L18 6M6 6l12 12"}):e.jsx("path",{d:"M4 6h16M4 12h16M4 18h16"})})})]})]}),e.jsx("div",{className:"lg:hidden overflow-hidden transition-all duration-300 ease-in-out",style:{height:a?"auto":"0",opacity:a?1:0,maxHeight:a?"500px":"0"},children:e.jsxs("div",{className:"mt-2 mx-0 bg-[var(--color-base-100)]/40 backdrop-blur-2xl rounded-[40px] relative",style:{boxShadow:"0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(155, 35, 234, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)"},children:[e.jsx("div",{className:"absolute inset-0 rounded-[40px]",style:{background:"linear-gradient(135deg, rgba(155, 35, 234, 0.15) 0%, rgba(251, 61, 255, 0.15) 50%, rgba(255, 33, 100, 0.15) 100%)",padding:"1px",WebkitMask:"linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor",maskComposite:"exclude"}}),e.jsxs("nav",{className:"flex flex-col gap-2 p-6 relative z-10",children:[l.map((r,x)=>e.jsx("a",{href:r.href,className:"text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors font-medium py-3 px-4 rounded-full hover:bg-[var(--color-base-100)]/50 mobile-nav-item",style:{animation:a?`slideIn 0.3s ease-out ${x*.1}s both`:"none"},onClick:()=>n(!1),children:r.label},r.href)),e.jsx("div",{className:"flex flex-col gap-3 pt-4 mt-2 border-t border-[var(--color-base-100)]/30",children:t?e.jsx("a",{href:"/profile",children:e.jsx(s,{variant:"primary",size:"md",className:"w-full",children:e.jsxs("span",{className:"flex items-center justify-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})}),"Mi Perfil"]})})}):e.jsxs(e.Fragment,{children:[e.jsx("a",{href:"/login",children:e.jsx(s,{variant:"ghost",size:"md",className:"w-full",children:"Iniciar Sesión"})}),e.jsx("a",{href:"/register",children:e.jsx(s,{variant:"primary",size:"md",className:"w-full",children:"Registrarse"})})]})})]})]})}),e.jsx("style",{children:`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .nav-link {
          transition: color 0.2s ease-out, transform 0.2s ease-out;
        }
        
        .nav-link:hover {
          transform: translateY(-2px);
        }
        
        .nav-link:active {
          transform: scale(0.95);
        }
        
        .mobile-menu-btn:active {
          transform: scale(0.9);
        }
        
        .header-container {
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-font-smoothing: antialiased;
        }
      `})]})}export{j as Header};
