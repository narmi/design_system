import{a as e,n as t}from"./rolldown-runtime-DaJ6WEGw.js";import{t as n}from"./react-BDsysHVl.js";import{n as r,t as i}from"./Row-DAOsQ0JG.js";import{n as a,r as o}from"./Button-BFH6daNv.js";import{n as s,t as c}from"./ProgressBar-D35cT6Vs.js";var l,u,d,f,p,m,h,g,_,v,y,b;t((()=>{l=e(n()),s(),r(),o(),{expect:u}=__STORYBOOK_MODULE_TEST__,d=e=>l.createElement(c,e),f=d.bind({}),f.args={percentComplete:25},p=d.bind({}),p.args={fullBleed:!0,percentComplete:50},p.parameters={docs:{description:{story:"The ProgressBar will fill 100% of its parent container. We typically pad our containers, but in the event the ProgressBar should span the whole container width, the `fullBleed` prop flattens the edges of the bar."}}},m=()=>{let[e,t]=(0,l.useState)(0),n=e=>{e>=0&&e<=100&&t(t=>t+e)};return l.createElement(l.Fragment,null,l.createElement(`div`,{className:`margin--bottom`},l.createElement(c,{percentComplete:e})),l.createElement(i,null,l.createElement(i.Item,{shrink:!0},l.createElement(a,{size:`xs`,label:`Add 25%`,onClick:()=>n(25)})),l.createElement(i.Item,{shrink:!0},l.createElement(a,{size:`xs`,label:`Add 33%`,onClick:()=>n(33)})),l.createElement(i.Item,{shrink:!0},l.createElement(a,{kind:`secondary`,size:`xs`,label:`Reset`,onClick:()=>t(0)}))))},m.parameters={docs:{description:{story:"The bar will animate (ease out) to its new position when `percentComplete` changes. Animation is disabled for users who prefer reduced motion."}}},h=[{caption:`Default: starts from empty`,to:75},{caption:`Continues forward from 50`,from:50,to:75},{caption:`Continues backward from 75`,from:75,to:50},{caption:`Same as percentComplete: no mount animation`,from:75,to:75}],g={position:`absolute`,width:1,height:1,padding:0,border:0,overflow:`hidden`,clipPath:`inset(50%)`,whiteSpace:`nowrap`},_=()=>{let[e,t]=(0,l.useState)(0);return l.createElement(l.Fragment,null,l.createElement(`div`,{key:e},h.map(({caption:e,from:t,to:n})=>l.createElement(`div`,{key:e,className:`margin--bottom--l`},l.createElement(`div`,{className:`fontSize--s fontColor--secondary margin--bottom--xs`},e),l.createElement(c,{percentComplete:n,initialPercentComplete:t})))),l.createElement(`button`,{type:`button`,style:g,onClick:()=>t(e=>e+1)},`Remount`))},v={name:`Interaction: Starts from initialPercentComplete on mount`,render:()=>l.createElement(_,null),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=()=>Array.from(t.querySelectorAll(`.nds-progressbar-fill`)),i=e=>{let{m41:t}=new DOMMatrixReadOnly(getComputedStyle(e).transform);return(1+t/e.offsetWidth)*100},a=e=>e.getAnimations().find(e=>e.transitionProperty===`transform`),o=r();await n.click(e.getByRole(`button`,{name:`Remount`}));let s=r();u(s).toHaveLength(h.length),h.forEach(({from:e=0,to:t},n)=>{let r=s[n];u(r).not.toBe(o[n]);let c=a(r);e===t||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?u(c).toBeUndefined():(c.pause(),c.currentTime=0,u(i(r)).toBeCloseTo(e,0),c.finish()),u(i(r)).toBeCloseTo(t,0)})},parameters:{docs:{description:{story:"The bar only animates between values while it stays mounted. A ProgressBar that mounts animates from `initialPercentComplete` (default `0`) to `percentComplete`, so a flow where each page renders its own ProgressBar refills from empty on every page.<br /><br />To make the bar pick up where it left off, pass the progress of the page the user came from as `initialPercentComplete`. This works in both directions. Pass the same value as `percentComplete` to skip the mount animation entirely."}}}},y={title:`Components/ProgressBar`,component:c},m.__docgenInfo={description:``,methods:[],displayName:`Animation`},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`args => <ProgressBar {...args} />`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => <ProgressBar {...args} />`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const [pct, setPct] = useState(0);
  const handleChange = amount => {
    if (amount >= 0 && amount <= 100) {
      setPct(p => p + amount);
    }
  };
  return <>
      <div className="margin--bottom">
        <ProgressBar percentComplete={pct} />
      </div>
      <Row>
        <Row.Item shrink>
          <Button size="xs" label="Add 25%" onClick={() => handleChange(25)} />
        </Row.Item>
        <Row.Item shrink>
          <Button size="xs" label="Add 33%" onClick={() => handleChange(33)} />
        </Row.Item>
        <Row.Item shrink>
          <Button kind="secondary" size="xs" label="Reset" onClick={() => setPct(0)} />
        </Row.Item>
      </Row>
    </>;
}`,...m.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Interaction: Starts from initialPercentComplete on mount",
  render: () => <MountCases />,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const getFills = () => Array.from(canvasElement.querySelectorAll(".nds-progressbar-fill"));
    // How much of the track the fill covers right now, from 0 to 100
    const shownPct = fill => {
      const {
        m41: offset
      } = new DOMMatrixReadOnly(getComputedStyle(fill).transform);
      return (1 + offset / fill.offsetWidth) * 100;
    };
    const mountTransition = fill => fill.getAnimations().find(animation => animation.transitionProperty === "transform");
    const fillsBefore = getFills();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remount"
    }));
    const fills = getFills();
    expect(fills).toHaveLength(MOUNT_CASES.length);
    MOUNT_CASES.forEach(({
      from = 0,
      to
    }, i) => {
      const fill = fills[i];
      // a new element, so this is a mount and not an update
      expect(fill).not.toBe(fillsBefore[i]);
      const transition = mountTransition(fill);
      if (from === to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        expect(transition).toBeUndefined();
      } else {
        // rewind to the first frame: the bar starts at initialPercentComplete
        transition.pause();
        transition.currentTime = 0;
        expect(shownPct(fill)).toBeCloseTo(from, 0);
        transition.finish();
      }
      expect(shownPct(fill)).toBeCloseTo(to, 0);
    });
  },
  parameters: {
    docs: {
      description: {
        story: "The bar only animates between values while it stays mounted. A ProgressBar that mounts animates from \`initialPercentComplete\` (default \`0\`) to \`percentComplete\`, so a flow where each page renders its own ProgressBar refills from empty on every page.<br /><br />To make the bar pick up where it left off, pass the progress of the page the user came from as \`initialPercentComplete\`. This works in both directions. Pass the same value as \`percentComplete\` to skip the mount animation entirely."
      }
    }
  }
}`,...v.parameters?.docs?.source}}},b=[`Overview`,`FullBleed`,`Animation`,`StartsFromInitialPercentComplete`]}))();export{m as Animation,p as FullBleed,f as Overview,v as StartsFromInitialPercentComplete,b as __namedExportsOrder,y as default};