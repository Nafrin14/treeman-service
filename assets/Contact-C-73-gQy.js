import{a as e,c as t,d as n,i as r,n as i,o as a,r as o,t as s,u as c}from"./index-D1sIlHnX.js";var l=n(c(),1),u=i();function d({url:e,city:t}){let[n,r]=(0,l.useState)(!1),i=(0,l.useRef)(null);return(0,l.useEffect)(()=>{let e=new IntersectionObserver(([t])=>{t.isIntersecting&&(r(!0),e.disconnect())},{rootMargin:`200px`});return i.current&&e.observe(i.current),()=>e.disconnect()},[]),(0,u.jsx)(`div`,{ref:i,children:n?(0,u.jsx)(`iframe`,{src:e,title:`${t} Contact Form`,loading:`lazy`,referrerPolicy:`strict-origin-when-cross-origin`,className:`\r
            h-[900px]\r
            w-full\r
            border-0\r
            `}):(0,u.jsx)(`div`,{className:`\r
            flex\r
            h-[900px]\r
            items-center\r
            justify-center\r
            rounded-xl\r
            bg-gray-50\r
            text-gray-500\r
            `,children:`Loading form...`})})}function f(){let{location:n}=t(),i=s[n]||s.syracuse;return(0,u.jsx)(`section`,{className:`bg-gray-50 py-16`,children:(0,u.jsxs)(`div`,{className:`mx-auto max-w-7xl px-6`,children:[(0,u.jsxs)(`div`,{className:`mx-auto mb-12 max-w-3xl text-center`,children:[(0,u.jsx)(`span`,{className:`\r
            inline-flex\r
            rounded-full\r
            bg-green-100\r
            px-5\r
            py-2\r
            text-sm\r
            font-semibold\r
            text-green-700\r
            `,children:`Contact Tree Experts`}),(0,u.jsx)(`h1`,{className:`\r
            mt-5\r
            text-3xl\r
            font-black\r
            text-gray-900\r
            md:text-5xl\r
            `,children:`Get Your Free Tree Service Estimate`}),(0,u.jsxs)(`p`,{className:`\r
            mt-4\r
            text-lg\r
            leading-8\r
            text-gray-600\r
            `,children:[`Schedule professional tree removal, trimming and complete tree care services in `,i.city,`.`]})]}),(0,u.jsxs)(`div`,{className:`grid gap-8 lg:grid-cols-12`,children:[(0,u.jsx)(`div`,{className:`lg:col-span-4`,children:(0,u.jsxs)(`div`,{className:`\r
              rounded-3xl\r
              bg-[#071b12]\r
              p-7\r
              text-white\r
              `,children:[(0,u.jsx)(`h2`,{className:`mb-7 text-2xl font-bold`,children:`Contact Us`}),(0,u.jsxs)(`div`,{className:`space-y-6`,children:[(0,u.jsx)(p,{icon:(0,u.jsx)(a,{}),title:`Call Us`,value:i.phone}),(0,u.jsx)(p,{icon:(0,u.jsx)(r,{}),title:`Email`,value:i.email}),(0,u.jsx)(p,{icon:(0,u.jsx)(e,{}),title:`Location`,value:i.city}),(0,u.jsx)(p,{icon:(0,u.jsx)(o,{}),title:`Working Hours`,value:`Mon - Sat : 8AM - 6PM`})]})]})}),(0,u.jsx)(`div`,{className:`lg:col-span-8`,children:(0,u.jsxs)(`div`,{className:`\r
              rounded-3xl\r
              bg-white\r
              p-5\r
              shadow-xl\r
              md:p-8\r
              `,children:[(0,u.jsx)(`h2`,{className:`\r
                mb-2\r
                text-2xl\r
                font-bold\r
                text-gray-900\r
                md:text-3xl\r
                `,children:`Request Free Estimate`}),(0,u.jsx)(`p`,{className:`mb-5 text-gray-500`,children:`Fill out the form and our tree service team will contact you shortly.`}),(0,u.jsx)(d,{url:i.contactForm,city:i.city})]})})]})]})})}function p({icon:e,title:t,value:n}){return(0,u.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,u.jsx)(`div`,{className:`\r
        flex\r
        h-11\r
        w-11\r
        items-center\r
        justify-center\r
        rounded-full\r
        bg-green-700\r
        `,children:e}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`p`,{className:`text-sm text-gray-400`,children:t}),(0,u.jsx)(`p`,{className:`font-semibold break-all`,children:n})]})]})}export{f as default};