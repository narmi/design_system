import{a as e,n as t}from"./rolldown-runtime-DaJ6WEGw.js";import{t as n}from"./react-BDsysHVl.js";import{n as r,t as i}from"./classcat-g2eN083O.js";import{i as a,n as o,r as s,t as c}from"./Errors-Ch383Tny.js";import{n as l,t as u}from"./useMergeRefs-DQgXfNAd.js";function d(){return d=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},d.apply(null,arguments)}var f,p,m=t((()=>{f=e(n()),r(),s(),u(),o(),p=(0,f.forwardRef)(({label:e,id:t,value:n,onChange:r,min:o,max:s,step:u,labelPosition:p=`top`,showLabel:m=!0,kind:h=`default`,errors:g=[],isDisabled:_=!1,name:v,onBlur:y},b)=>{let{errorId:x,hasError:S,controlProps:C}=a({id:t,errors:g,isDisabled:_}),w=(0,f.useRef)(null),T=l(b,w),E=({valueAsNumber:e})=>Number.isNaN(e)?null:e,D=e=>{let t=w.current;if(!t)return;let n=t.value;t[e]();let i=E(t);t.value=n,r(i)};return f.createElement(`div`,{className:i([`nds-field`,`nds-field--${h}`,{"nds-field--isDisabled":_,"nds-field--hasError":S}])},f.createElement(`div`,{className:i([`nds-field-stepper-layout`,`nds-field-stepper-layout--${m?p:`top`}`])},m&&f.createElement(`label`,{className:`nds-field-label nds-field-stepper-label`,htmlFor:C.id},e),f.createElement(`div`,{className:`nds-field-input-box nds-field-stepper-box`},f.createElement(`button`,{type:`button`,className:`nds-field-stepper-decrement button--reset`,"aria-label":`Decrease ${e}`,disabled:_,onClick:()=>D(`stepDown`)},f.createElement(`i`,{className:`narmi-icon-minus`,"aria-hidden":`true`})),f.createElement(`input`,d({ref:T,type:`number`,value:n??``,onChange:({currentTarget:e})=>r(E(e)),min:o,max:s,step:u,name:v,onBlur:y,"aria-label":m?void 0:e},C)),f.createElement(`button`,{type:`button`,className:`nds-field-stepper-increment button--reset`,"aria-label":`Increase ${e}`,disabled:_,onClick:()=>D(`stepUp`)},f.createElement(`i`,{className:`narmi-icon-plus`,"aria-hidden":`true`})))),f.createElement(c,{id:x,errors:g}))}),p.displayName=`Field.Stepper`;try{p.displayName=`Field.Stepper`,p.__docgenInfo={description:"Field.Stepper renders a native `<input type=\"number\">` between a decrement\nand an increment button. The buttons call the input's own `stepDown()` and\n`stepUp()`, so stepping, the `min`/`max` bounds and keyboard support all\ncome from the browser.\n\n`label` is always the input's accessible name, wherever `labelPosition`\nputs the visible label and whether or not `showLabel` renders it.",displayName:`Field.Stepper`,filePath:`/home/runner/work/design_system/design_system/src/Field/Stepper/index.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:"Current number, or `null` when the input is empty (controlled)",name:`value`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!0,tags:{},type:{name:`number`}},onChange:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:"Called with the new number, or `null` when the input is emptied",name:`onChange`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!0,tags:{},type:{name:`(value: number) => void`}},min:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:`Lowest allowed value`,name:`min`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!1,tags:{},type:{name:`number`}},max:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:`Highest allowed value`,name:`max`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!1,tags:{},type:{name:`number`}},step:{defaultValue:{value:`1`},declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:`Amount each increment or decrement changes the value by`,name:`step`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!1,tags:{default:`1`},type:{name:`number`}},labelPosition:{defaultValue:{value:`top`},declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:"Where the label sits relative to the control: above it, before it or\nafter it. `start` and `end` follow the reading direction.",name:`labelPosition`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!1,tags:{default:`"top"`},type:{name:`"top" | "start" | "end"`}},showLabel:{defaultValue:{value:`true`},declarations:[{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`}],description:"Set to `false` to remove the visible label. `label` is still required\nand remains the control's accessible name.",name:`showLabel`,parent:{fileName:`design_system/src/Field/Stepper/index.tsx`,name:`FieldStepperProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`label`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!0,tags:{},type:{name:`string`}},id:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`id`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`string`}},errors:{defaultValue:{value:`[]`},declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`errors`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`string[]`}},isDisabled:{defaultValue:{value:`false`},declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`isDisabled`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`boolean`}},kind:{defaultValue:{value:`default`},declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldVariantProps`}],description:`Visual variant of the field.
By default, all fields render with a border.

The "borderless" variant may be used on a darker backgrounds where
the field's white background provides the shape of the input.`,name:`kind`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldVariantProps`},required:!1,tags:{default:`"default"`},type:{name:`"default" | "borderless"`}}},tags:{}}}catch{}}));function h(){return h=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},h.apply(null,arguments)}var g,_,v,y,b,x,S,C,w,T,E,D;t((()=>{g=e(n()),m(),_={title:`Components/Field/Field.Stepper`,component:p},v=e=>{let[t,n]=(0,g.useState)(e.value??null);return g.createElement(g.Fragment,null,g.createElement(p,h({},e,{value:t,onChange:n})),g.createElement(`p`,{className:`fontSize--s fontColor--secondary margin--top--s`},`value: `,g.createElement(`code`,null,JSON.stringify(t))))},y=v.bind({}),y.args={id:`rewards-checking`,label:`Rewards Checking`,value:1},b=()=>{let[e,t]=(0,g.useState)(1);return g.createElement(`div`,{className:`bgColor--smokeGrey padding--all--l rounded--all`},g.createElement(`div`,{className:`margin--bottom--l`},g.createElement(p,{id:`stepper-kind-default`,label:`Default`,kind:`default`,value:e,onChange:t})),g.createElement(`div`,{className:`margin--bottom--l`},g.createElement(p,{id:`stepper-kind-borderless`,label:`Borderless`,kind:`borderless`,value:e,onChange:t})))},x=v.bind({}),x.args={id:`with-min-and-max`,label:`Savings and Checking`,value:2,min:0,max:5},S=v.bind({}),S.args={id:`label-at-start`,label:`Rewards Checking`,value:2,labelPosition:`start`},S.parameters={docs:{description:{story:"`labelPosition` places the label above the control (`top`, the default), before it (`start`) or after it (`end`)."}}},C=v.bind({}),C.args={id:`label-at-end`,label:`Rewards Checking`,value:2,labelPosition:`end`},w=v.bind({}),w.args={id:`hidden-label`,label:`Rewards Checking`,value:1,showLabel:!1},w.parameters={docs:{description:{story:"`showLabel={false}` removes the visible label. `label` is still required: it stays the input's accessible name."}}},T=v.bind({}),T.args={id:`with-errors`,label:`Rewards Checking`,value:0,errors:[`Choose at least one account`]},E=v.bind({}),E.args={id:`disabled`,label:`Rewards Checking`,value:1,isDisabled:!0},b.__docgenInfo={description:'`kind` sets the visual variant of the field. The `"borderless"` kind has no border\nuntil it is hovered, focused or has an error.',methods:[],displayName:`Kinds`},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const [value, setValue] = useState(1);
  return (
    // On a grey surface, so the borderless field's white box is visible
    <div className="bgColor--smokeGrey padding--all--l rounded--all">
      <div className="margin--bottom--l">
        <FieldStepper id="stepper-kind-default" label="Default" kind="default" value={value} onChange={setValue} />
      </div>
      <div className="margin--bottom--l">
        <FieldStepper id="stepper-kind-borderless" label="Borderless" kind="borderless" value={value} onChange={setValue} />
      </div>
    </div>
  );
}`,...b.parameters?.docs?.source},description:{story:'`kind` sets the visual variant of the field. The `"borderless"` kind has no border\nuntil it is hovered, focused or has an error.',...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? null);
  return <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>;
}`,...E.parameters?.docs?.source}}},D=[`Overview`,`Kinds`,`WithMinAndMax`,`LabelAtStart`,`LabelAtEnd`,`HiddenLabel`,`WithErrors`,`Disabled`]}))();export{E as Disabled,w as HiddenLabel,b as Kinds,C as LabelAtEnd,S as LabelAtStart,y as Overview,T as WithErrors,x as WithMinAndMax,D as __namedExportsOrder,_ as default};