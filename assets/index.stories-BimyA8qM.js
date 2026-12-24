import{a as e,n as t}from"./rolldown-runtime-DaJ6WEGw.js";import{t as n}from"./react-BDsysHVl.js";import{r,t as i}from"./AsElement-C7Ldlhif.js";import{n as a,t as o}from"./classcat-g2eN083O.js";import{n as s,t as c}from"./Row-CZ0oOqNs.js";import{n as l,t as u}from"./Tooltip-gN4cbI-1.js";import{r as d,t as f}from"./Count-CZNvkWQR.js";var p,m,h,g,_=t((()=>{p=e(n()),a(),s(),d(),l(),r(),m=[`info`,`success`,`warn`,`error`,`primary`,`secondary`],h=(e,t)=>{let[n,r]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{if(!e)return;let t=()=>r(e.scrollWidth>e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[e,t]),n},g=({label:e,kind:t=`primary`,count:n,onDismiss:r,onClick:a,startIcon:s,endIcon:l,hasBorder:d=!1,radiusSize:m=`m`,isLabelVisible:g=!0,isLabelSelectable:_=!1,hasTooltipWhenTruncated:v=!1})=>{let[y,b]=(0,p.useState)(null),x=h(v?y:null,e),S=typeof a==`function`,C=!S&&typeof r==`function`,w=t===`primary`||t===`secondary`?`theme`:t,T=p.createElement(`div`,{ref:v?b:void 0,className:o([`nds-chip-label`,`whiteSpace--truncate`,{"nds-chip-label--selectable":_}])},e);return p.createElement(i,{elementType:S?`button`:`div`,onClick:S?a:void 0,type:S?`button`:void 0,"aria-label":g?void 0:e,className:o([`nds-chip`,`fontSize--s`,`nds-chip--${t}`,`fontColor--${t}`,{"button--reset":S,"nds-chip--button":S,"nds-chip--hasBorder":d,"padding--x--xxs":!g},`rounded--all--${m}`])},p.createElement(c,{alignItems:`center`,gapSize:`xs`},s&&p.createElement(c.Item,{shrink:!0},p.createElement(`span`,{className:o([`nds-chip-icon`,`narmi-icon-${s}`])})),g&&p.createElement(c.Item,{shrink:!0,className:`nds-chip-labelItem`},v&&x?p.createElement(u,{text:e,wrapperDisplay:`block`,focusable:!S},T):T),n&&p.createElement(c.Item,{shrink:!0},p.createElement(f,{kind:w,value:n})),l&&p.createElement(c.Item,{shrink:!0},p.createElement(`span`,{className:o([`nds-chip-icon`,`narmi-icon-${l}`])})),C&&p.createElement(c.Item,{shrink:!0},p.createElement(`button`,{onClick:r,"aria-label":`Remove chip`,className:o([`nds-chip-dismiss`,`nds-chip-icon`,`button--reset`,`fontColor--${t}`])},p.createElement(`span`,{className:`narmi-icon-x`})))))};try{g.displayName=`Chip`,g.__docgenInfo={description:"Component for rendering status, filters, selection, and more.\nA `Chip` may contain between 0 and 1 click targets - never more.\nLong labels truncate to fit; see `hasTooltipWhenTruncated` to show them in full.\n\nSupersedes `Tag`.",displayName:`Chip`,filePath:`/home/runner/work/design_system/design_system/src/Chip/index.tsx`,methods:[],props:{label:{defaultValue:null,declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`String to render within chip`,name:`label`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!0,tags:{},type:{name:`string`}},kind:{defaultValue:{value:`primary`},declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`Variant of Chip`,name:`kind`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`"error" | "info" | "primary" | "secondary" | "success" | "warn"`}},onDismiss:{defaultValue:null,declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:"When an `onDismiss` handler is passed, the Chip will render a close button",name:`onDismiss`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`(e: MouseEvent<Element, MouseEvent> | KeyboardEvent<Element>) => void`}},onClick:{defaultValue:null,declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:"When an `onClick` handler is passed, renders the entire Chip as a button.\nOVERRIDES `onDismiss` - only one click target per chip is allowed.",name:`onClick`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`(e: MouseEvent<Element, MouseEvent> | KeyboardEvent<Element>) => void`}},startIcon:{defaultValue:null,declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`Icon by name, rendered at Chip start`,name:`startIcon`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`IconName`}},endIcon:{defaultValue:null,declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`Icon by name, rendered at Chip end`,name:`endIcon`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`IconName`}},count:{defaultValue:null,declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:"Displays a Count after the `label`",name:`count`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`string | number`}},hasBorder:{defaultValue:{value:`false`},declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:"Adds a border to the badge when `true`",name:`hasBorder`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`boolean`}},radiusSize:{defaultValue:{value:`m`},declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`Defines the border radius size of the chip`,name:`radiusSize`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`"s" | "m" | "l"`}},isLabelVisible:{defaultValue:{value:`true`},declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`Defines if the label is visible`,name:`isLabelVisible`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`boolean`}},isLabelSelectable:{defaultValue:{value:`false`},declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:`Allows the label text to be selected/copied when \`true\`. Off by default since Chips are
typically short filter/status tags where accidental text selection is undesirable, but
some Chips (e.g. surfacing an error message) carry content a user may want to copy.`,name:`isLabelSelectable`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`boolean`}},hasTooltipWhenTruncated:{defaultValue:{value:`false`},declarations:[{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`}],description:"When `true`, a label that is truncated to fit shows in full in a `Tooltip`\non hover or keyboard focus. Labels that fit don't get a tooltip.",name:`hasTooltipWhenTruncated`,parent:{fileName:`design_system/src/Chip/index.tsx`,name:`ChipProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{}}}catch{}}));function v(){return v=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},v.apply(null,arguments)}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;t((()=>{y=e(n()),s(),_(),b=e=>y.createElement(g,e),x=b.bind({}),x.args={label:`Label`,onDismiss:()=>{},count:5},S=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`When an `,y.createElement(`code`,null,`onDismiss`),` handler is passed, a close icon will render as a button at the end of the Chip`),y.createElement(g,{label:`Dismissable`,onDismiss:()=>{}})),C=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`When an `,y.createElement(`code`,null,`onClick`),` handler is passed, the entire chip becomes clickable.`),y.createElement(g,{label:`Clickable Chip`,onClick:()=>{}})),w=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`When the `,y.createElement(`code`,null,`hasBorder`)," prop is set to true, a border will be rendered based on the `kind` of the Chip."),y.createElement(g,{kind:`warn`,label:`Bordered`,hasBorder:!0})),T=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`By default a Chip's label is not selectable, since Chips are typically short filter/status tags. When the`,` `,y.createElement(`code`,null,`isLabelSelectable`),` prop is set to true, the label text can be selected/copied — useful when a Chip surfaces content like an error message.`),y.createElement(g,{kind:`error`,label:`Selectable error text`,isLabelSelectable:!0})),E=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`The `,y.createElement(`code`,null,`radiusSize`),` prop controls the border radius of the Chip. Accepts `,y.createElement(`code`,null,`"s"`),`, `,y.createElement(`code`,null,`"m"`),` (default), or `,y.createElement(`code`,null,`"l"`),`.`),y.createElement(c,{alignItems:`center`,gapSize:`s`},[`s`,`m`,`l`].map(e=>y.createElement(c.Item,{key:e,shrink:!0},y.createElement(g,{label:`radiusSize "${e}"`,radiusSize:e}))))),D=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`Chip accepts both a `,y.createElement(`code`,null,`startIcon`),` and `,y.createElement(`code`,null,`endIcon`),` prop.`),y.createElement(g,{kind:`info`,label:`Trigger Dropdown`,onClick:()=>{},endIcon:`chevron-down`})),O=()=>y.createElement(y.Fragment,null,y.createElement(`p`,null,`Chip accepts both a `,y.createElement(`code`,null,`startIcon`),` and `,y.createElement(`code`,null,`endIcon`),` prop.`),y.createElement(g,{kind:`info`,isLabelVisible:!1,onClick:()=>{},endIcon:`zap`})),k=[`anchor`,`wifi`,`sun`,`phone-off`,`moon`,`music`],A=()=>y.createElement(`ul`,{className:`list--reset`},m.map((e,t)=>y.createElement(`li`,{key:`${e}-${t}`,className:`margin--bottom`},y.createElement(c,{alignItems:`center`,gapSize:`xs`},y.createElement(c.Item,{shrink:!0},y.createElement(g,{kind:e,label:`Label`})),y.createElement(c.Item,{shrink:!0},y.createElement(g,{kind:e,label:`Label`,startIcon:k[t]})),y.createElement(c.Item,{shrink:!0},y.createElement(g,{kind:e,label:`Label`,count:`5`})),y.createElement(c.Item,{shrink:!0},y.createElement(g,v({kind:e},x.args))),y.createElement(c.Item,{shrink:!0},y.createElement(`div`,{style:{textTransform:`capitalize`},className:`padding--right--xl`},e)))))),j=`A very long label that keeps going well past the width of its container`,M=()=>y.createElement(y.Fragment,null,y.createElement(`div`,{className:`margin--bottom`},y.createElement(g,{kind:`info`,label:`${j} and past the 60ch limit`})),y.createElement(`div`,{className:`margin--bottom`,style:{width:`160px`}},y.createElement(g,{kind:`error`,label:j})),y.createElement(`div`,{className:`margin--bottom`,style:{width:`160px`}},y.createElement(g,{kind:`success`,label:j,startIcon:`sun`,count:`5`})),y.createElement(`div`,{style:{width:`160px`}},y.createElement(g,{kind:`warn`,label:`Short label`}))),M.parameters={docs:{description:{story:`Long labels truncate with an ellipsis at 60 characters wide, or sooner when the Chip's container is narrower.`}}},N=()=>y.createElement(y.Fragment,null,y.createElement(`div`,{className:`margin--bottom`,style:{width:`160px`}},y.createElement(g,{kind:`info`,label:j,hasTooltipWhenTruncated:!0})),y.createElement(`div`,{style:{width:`160px`}},y.createElement(g,{kind:`info`,label:`Short label`,hasTooltipWhenTruncated:!0}))),N.parameters={docs:{description:{story:"With `hasTooltipWhenTruncated`, a truncated label shows in full in a Tooltip on hover or keyboard focus. Labels that fit don't get a tooltip."}}},P={title:`Components/Chip`,component:g},S.__docgenInfo={description:``,methods:[],displayName:`WithDismiss`},C.__docgenInfo={description:``,methods:[],displayName:`AsButton`},w.__docgenInfo={description:``,methods:[],displayName:`WithBorder`},T.__docgenInfo={description:``,methods:[],displayName:`SelectableLabel`},E.__docgenInfo={description:``,methods:[],displayName:`RadiusSize`},D.__docgenInfo={description:``,methods:[],displayName:`CustomIcon`},O.__docgenInfo={description:``,methods:[],displayName:`IconOnly`},A.__docgenInfo={description:``,methods:[],displayName:`Kinds`},M.__docgenInfo={description:``,methods:[],displayName:`LabelTruncation`},N.__docgenInfo={description:``,methods:[],displayName:`TooltipWhenTruncated`},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`args => <Chip {...args} />`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => <>
    <p>
      When an <code>onDismiss</code> handler is passed, a close icon will render
      as a button at the end of the Chip
    </p>
    <Chip label="Dismissable" onDismiss={() => {}} />
  </>`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => <>
    <p>
      When an <code>onClick</code> handler is passed, the entire chip becomes
      clickable.
    </p>
    <Chip label="Clickable Chip" onClick={() => {}} />
  </>`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => <>
    <p>
      When the <code>hasBorder</code> prop is set to true, a border will be
      rendered based on the \`kind\` of the Chip.
    </p>
    <Chip kind="warn" label="Bordered" hasBorder={true} />
  </>`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => <>
    <p>
      By default a Chip&apos;s label is not selectable, since Chips are
      typically short filter/status tags. When the{" "}
      <code>isLabelSelectable</code> prop is set to true, the label text can be
      selected/copied — useful when a Chip surfaces content like an error
      message.
    </p>
    <Chip kind="error" label="Selectable error text" isLabelSelectable={true} />
  </>`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => <>
    <p>
      The <code>radiusSize</code> prop controls the border radius of the Chip.
      Accepts <code>&quot;s&quot;</code>, <code>&quot;m&quot;</code> (default),
      or <code>&quot;l&quot;</code>.
    </p>
    <Row alignItems="center" gapSize="s">
      {["s", "m", "l"].map(size => <Row.Item key={size} shrink>
          <Chip label={\`radiusSize "\${size}"\`} radiusSize={size} />
        </Row.Item>)}
    </Row>
  </>`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => <>
    <p>
      Chip accepts both a <code>startIcon</code> and <code>endIcon</code> prop.
    </p>
    <Chip kind="info" label="Trigger Dropdown" onClick={() => {}} endIcon="chevron-down" />
  </>`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => <>
    <p>
      Chip accepts both a <code>startIcon</code> and <code>endIcon</code> prop.
    </p>
    <Chip kind="info" isLabelVisible={false} onClick={() => {}} endIcon="zap" />
  </>`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => <ul className="list--reset">
    {VALID_KINDS.map((k, i) => <li key={\`\${k}-\${i}\`} className="margin--bottom">
        <Row alignItems="center" gapSize="xs">
          <Row.Item shrink>
            <Chip kind={k} label="Label" />
          </Row.Item>
          <Row.Item shrink>
            <Chip kind={k} label="Label" startIcon={storyIcons[i]} />
          </Row.Item>
          <Row.Item shrink>
            <Chip kind={k} label="Label" count="5" />
          </Row.Item>
          <Row.Item shrink>
            <Chip kind={k} {...Overview.args} />
          </Row.Item>
          <Row.Item shrink>
            <div style={{
          textTransform: "capitalize"
        }} className="padding--right--xl">
              {k}
            </div>
          </Row.Item>
        </Row>
      </li>)}
  </ul>`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => <>
    <div className="margin--bottom">
      <Chip kind="info" label={\`\${longLabel} and past the 60ch limit\`} />
    </div>
    <div className="margin--bottom" style={{
    width: "160px"
  }}>
      <Chip kind="error" label={longLabel} />
    </div>
    <div className="margin--bottom" style={{
    width: "160px"
  }}>
      <Chip kind="success" label={longLabel} startIcon="sun" count="5" />
    </div>
    <div style={{
    width: "160px"
  }}>
      <Chip kind="warn" label="Short label" />
    </div>
  </>`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`() => <>
    <div className="margin--bottom" style={{
    width: "160px"
  }}>
      <Chip kind="info" label={longLabel} hasTooltipWhenTruncated />
    </div>
    <div style={{
    width: "160px"
  }}>
      <Chip kind="info" label="Short label" hasTooltipWhenTruncated />
    </div>
  </>`,...N.parameters?.docs?.source}}},F=[`Overview`,`WithDismiss`,`AsButton`,`WithBorder`,`SelectableLabel`,`RadiusSize`,`CustomIcon`,`IconOnly`,`Kinds`,`LabelTruncation`,`TooltipWhenTruncated`]}))();export{C as AsButton,D as CustomIcon,O as IconOnly,A as Kinds,M as LabelTruncation,x as Overview,E as RadiusSize,T as SelectableLabel,N as TooltipWhenTruncated,w as WithBorder,S as WithDismiss,F as __namedExportsOrder,P as default};