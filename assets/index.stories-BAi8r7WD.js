import{a as e,n as t}from"./rolldown-runtime-DaJ6WEGw.js";import{t as n}from"./react-BDsysHVl.js";import{n as r,t as i}from"./classcat-g2eN083O.js";import{n as a,t as o}from"./Row-DoYIubWG.js";import{n as ee,t as s}from"./useDropdownLayer-BRH-ImhL.js";import{n as c,t as l}from"./downshift.esm-BMc0JYm0.js";import{n as u,t as d}from"./util-B1EBjEh4.js";import{i as te,n as f,r as p,t as ne}from"./Errors-Ch383Tny.js";import{n as m,t as h}from"./Select-DGL3l7TB.js";import{i as g,n as _,r as v,t as y}from"./selection-BHfpiuUT.js";var b,x,S=t((()=>{b=e(n()),x=({children:e})=>b.createElement(b.Fragment,null,e),x.displayName=`Field.Combobox.Item`;try{Field.Combobox.Item.displayName=`Field.Combobox.Item`,Field.Combobox.Item.__docgenInfo={description:`Compound child for Field.Combobox.
Renders its children directly — all filtering and interaction
is handled by the parent FieldCombobox via downshift.`,displayName:`Field.Combobox.Item`,filePath:`/home/runner/work/design_system/design_system/src/Field/Combobox/ComboboxItem.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/ComboboxItem.tsx`,name:`FieldComboboxItemProps`}],description:"The value passed to `onChange` when this item is selected",name:`value`,parent:{fileName:`design_system/src/Field/Combobox/ComboboxItem.tsx`,name:`FieldComboboxItemProps`},required:!0,tags:{},type:{name:`string`}},searchValue:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/ComboboxItem.tsx`,name:`FieldComboboxItemProps`}],description:"Text shown in the input when this item is selected, and matched against\nas the user types. Defaults to `children` when it's a string,\notherwise `value`.",name:`searchValue`,parent:{fileName:`design_system/src/Field/Combobox/ComboboxItem.tsx`,name:`FieldComboboxItemProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/ComboboxItem.tsx`,name:`FieldComboboxItemProps`}],description:`Display content for the option`,name:`children`,parent:{fileName:`design_system/src/Field/Combobox/ComboboxItem.tsx`,name:`FieldComboboxItemProps`},required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})),C,w=t((()=>{C=()=>null,C.displayName=`Field.Combobox.Action`;try{Field.Combobox.Action.displayName=`Field.Combobox.Action`,Field.Combobox.Action.__docgenInfo={description:`Compound child for Field.Combobox.
Shows after the options whatever the user has typed, and runs \`onSelect\`
when picked, for example to open a form that adds a new option.
Rendering is handled by the parent FieldCombobox.`,displayName:`Field.Combobox.Action`,filePath:`/home/runner/work/design_system/design_system/src/Field/Combobox/ComboboxAction.tsx`,methods:[],props:{label:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/ComboboxAction.tsx`,name:`FieldComboboxActionProps`}],description:`Text shown for the action, after a plus icon`,name:`label`,parent:{fileName:`design_system/src/Field/Combobox/ComboboxAction.tsx`,name:`FieldComboboxActionProps`},required:!0,tags:{},type:{name:`string`}},onSelect:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/ComboboxAction.tsx`,name:`FieldComboboxActionProps`}],description:`Called when the user picks the action. It never changes the field's value.`,name:`onSelect`,parent:{fileName:`design_system/src/Field/Combobox/ComboboxAction.tsx`,name:`FieldComboboxActionProps`},required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}}));function T(){return T=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},T.apply(null,arguments)}var E,D,O,k,A=t((()=>{E=e(n()),l(),r(),p(),s(),f(),a(),S(),w(),{stateChangeTypes:D}=c,O=({props:e})=>e.searchValue??(typeof e.children==`string`?e.children:e.value),k=({label:e,id:t,value:n,onChange:r,placeholder:a,startIcon:s,kind:l=`default`,errors:u=[],isDisabled:d=!1,renderHelperText:f,children:p})=>{let{errorId:m,labelId:h,controlProps:g}=te({id:t,errors:u,isDisabled:d}),[_,v]=(0,E.useState)(``),y=(0,E.useId)(),{itemsByValue:b,actionsById:x}=(0,E.useMemo)(()=>{let e=E.Children.toArray(p).filter(e=>E.isValidElement(e)),t=e=>e.type===C;return{itemsByValue:new Map(e.filter(e=>!t(e)).map(e=>[e.props.value,e])),actionsById:new Map(e.filter(t).map((e,t)=>[`${y}-action-${t}`,e]))}},[p,y]),S=(0,E.useRef)(null);(0,E.useEffect)(()=>{let e=S.current;e&&(S.current=null,x.get(e)?.props.onSelect())});let w=e=>{let t=e?b.get(e):void 0;return t?O(t):``},k=e=>[...b.keys()].filter(t=>w(t).toLowerCase().startsWith(e.toLowerCase())),A=e=>e&&k(e).length?0:-1,j=k(_),M=[...j,...x.keys()],N=(e,t,n)=>{let r=M[t.highlightedIndex];return x.has(r)?e?r:t.selectedItem:r??(t.inputValue?n:null)},P=b.has(n)?n:null,{isOpen:F,inputValue:I,highlightedIndex:L,setHighlightedIndex:R,setInputValue:z,closeMenu:B,getLabelProps:V,getInputProps:H,getToggleButtonProps:U,getMenuProps:W,getItemProps:G}=c({items:M,selectedItem:P,itemToString:w,inputId:g.id,labelId:h,onSelectedItemChange:({selectedItem:e})=>r(e??``),onIsOpenChange:({isOpen:e})=>{e||v(``)},stateReducer:(e,{type:t,changes:n,selectItem:r})=>{let i=n;switch(t){case D.InputChange:return{...n,highlightedIndex:A(n.inputValue)};case D.MenuMouseLeave:return _?e:n;case D.InputClick:return e.isOpen?e:n;case D.InputKeyDownEscape:if(!e.isOpen)return e;break;case D.ControlledPropUpdatedSelectedItem:return{...n,isOpen:!1,highlightedIndex:-1};case D.InputBlur:case D.InputKeyDownEnter:i={...n,selectedItem:N(t===D.InputKeyDownEnter||!!r,e,n.selectedItem)}}return i.selectedItem&&x.has(i.selectedItem)&&(S.current=i.selectedItem,i={...i,selectedItem:e.selectedItem,isOpen:!1}),e.isOpen&&i.isOpen===!1?{...i,inputValue:w(i.selectedItem??null)}:i}});(0,E.useEffect)(()=>{F&&R(A(_))},[j.join(`
`)]);let K=w(P);(0,E.useEffect)(()=>{if(F||I===K)return;let e=setTimeout(()=>z(K));return()=>clearTimeout(e)},[F,I,K]),(0,E.useEffect)(()=>{d&&B()},[d]);let q=F&&M.length>0,{anchorProps:J,layerProps:Y}=ee({isOpen:q,ariaPopupType:`listbox`});return E.createElement(`div`,{className:i([`nds-field`,`nds-field--${l}`,{"nds-field--isDisabled":d,"nds-field--hasError":u.length>0}])},E.createElement(o,{alignItems:`center`},E.createElement(o.Item,null,E.createElement(`label`,T({className:`nds-field-label`},V()),e)),E.createElement(o.Item,{shrink:!0},E.createElement(`div`,{className:`fontColor--secondary fontSize--s`},f?.()))),E.createElement(`div`,{className:`nds-field-input-box`,ref:J.ref,style:J.style},E.createElement(o,{alignItems:`center`,gapSize:`xs`},s&&E.createElement(o.Item,{shrink:!0},E.createElement(`i`,{role:`img`,className:`narmi-icon-${s}`,"aria-hidden":`true`})),E.createElement(o.Item,null,E.createElement(`input`,H({...g,placeholder:a,onChange:e=>v(e.currentTarget.value),"aria-expanded":q}))),E.createElement(o.Item,{shrink:!0},E.createElement(`button`,T({type:`button`,className:`nds-field-combobox-toggle button--reset`,"aria-hidden":`true`},U({disabled:d,onMouseDown:e=>e.preventDefault()})),E.createElement(`i`,{className:`narmi-icon-chevron-${q?`up`:`down`}`,"aria-hidden":`true`}))))),E.createElement(`div`,T({},W({ref:Y.ref}),{className:`nds-field-listbox nds-field-combobox-listbox`,style:Y.style}),E.createElement(`ul`,{className:`list--reset`,role:`presentation`},F&&j.map((e,t)=>E.createElement(`li`,T({key:e,className:i([`nds-field-option`,{"nds-field-option--highlighted":L===t}])},G({item:e,index:t})),b.get(e))),F&&[...x].map(([e,t],n)=>{let r=j.length+n;return E.createElement(`li`,T({key:e,className:i([`nds-field-option`,`nds-field-option--action`,{"nds-field-option--highlighted":L===r}])},G({item:e,index:r})),E.createElement(o,{as:`span`,gapSize:`xxs`,alignItems:`center`},E.createElement(o.Item,{as:`span`,shrink:!0},E.createElement(`i`,{className:`narmi-icon-plus`,"aria-hidden":`true`})),E.createElement(o.Item,{as:`span`},E.createElement(`span`,{className:`fontWeight--semibold`},t.props.label))))}))),E.createElement(ne,{id:m,errors:u}))},k.displayName=`Field.Combobox`,k.Item=x,k.Action=C;try{k.displayName=`Field.Combobox`,k.__docgenInfo={description:`Field.Combobox renders a text input that filters a list of options,
styled consistently with Field.Text and Field.Select.
It uses downshift's \`useCombobox\` for keyboard navigation and ARIA,
and \`useDropdownLayer\` for dropdown positioning.

Typing highlights the first matching option, and Enter, Tab or clicking
away selects it. Leaving the field with text that matches nothing puts
back the current selection; emptying the input clears it.

Field.Combobox.Action rows always show after the matching options.
Clicking one, or pressing Enter or Tab on it, runs its \`onSelect\` and keeps the selection.`,displayName:`Field.Combobox`,filePath:`/home/runner/work/design_system/design_system/src/Field/Combobox/index.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`}],description:`Currently selected value (controlled). Empty string when nothing is selected.`,name:`value`,parent:{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`},required:!0,tags:{},type:{name:`string`}},onChange:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`}],description:'Called with the new value when the selection changes, or `""` when it\'s cleared',name:`onChange`,parent:{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`},required:!0,tags:{},type:{name:`(value: string) => void`}},placeholder:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`}],description:`Placeholder text when the input is empty`,name:`placeholder`,parent:{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`}],description:`Field.Combobox.Item elements, then any Field.Combobox.Action elements`,name:`children`,parent:{fileName:`design_system/src/Field/Combobox/index.tsx`,name:`FieldComboboxProps`},required:!0,tags:{},type:{name:`ReactNode`}},id:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`id`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`label`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!0,tags:{},type:{name:`string`}},errors:{defaultValue:{value:`[]`},declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`errors`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`string[]`}},isDisabled:{defaultValue:{value:`false`},declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`isDisabled`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`boolean`}},renderHelperText:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`}],description:``,name:`renderHelperText`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldBaseProps`},required:!1,tags:{},type:{name:`() => ReactNode`}},kind:{defaultValue:{value:`default`},declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldVariantProps`}],description:`Visual variant of the field.
By default, all fields render with a border.

The "borderless" variant may be used on a darker backgrounds where
the field's white background provides the shape of the input.`,name:`kind`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldVariantProps`},required:!1,tags:{default:`"default"`},type:{name:`"default" | "borderless"`}},startIcon:{defaultValue:null,declarations:[{fileName:`design_system/src/Field/types.ts`,name:`FieldDecorationProps`}],description:``,name:`startIcon`,parent:{fileName:`design_system/src/Field/types.ts`,name:`FieldDecorationProps`},required:!1,tags:{},type:{name:`IconName`}}},tags:{}}}catch{}}));function j(){return j=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},j.apply(null,arguments)}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,re;t((()=>{M=e(n()),A(),m(),g(),d(),_(),{expect:N,screen:P,waitFor:F}=__STORYBOOK_MODULE_TEST__,I=y.icons.map(e=>e.properties.name).filter(Boolean),L={title:`Components/Field/Field.Combobox`,component:k,args:{errors:[]},argTypes:{startIcon:{control:`select`,options:[null,...I]}}},R=u.map(e=>({value:e,label:e})),z=e=>{let[t,n]=(0,M.useState)(e.value||``);return M.createElement(k,j({},e,{value:t,onChange:n}),R.map(({value:e,label:t})=>M.createElement(k.Item,{key:e,value:e},t)))},B=z.bind({}),B.args={label:`State`,placeholder:`Select a state`},V=()=>{let[e,t]=(0,M.useState)(``);return M.createElement(`div`,{className:`bgColor--smokeGrey padding--all--l rounded--all`},M.createElement(`div`,{className:`margin--bottom--l`},M.createElement(k,{id:`combobox-kind-default`,label:`Default`,kind:`default`,placeholder:`Select a state`,value:e,onChange:t},R.map(({value:e,label:t})=>M.createElement(k.Item,{key:e,value:e},t)))),M.createElement(`div`,{className:`margin--bottom--l`},M.createElement(k,{id:`combobox-kind-borderless`,label:`Borderless`,kind:`borderless`,placeholder:`Select a state`,value:e,onChange:t},R.map(({value:e,label:t})=>M.createElement(k.Item,{key:e,value:e},t)))))},H={name:`Interaction: Filters as you type`,render:()=>M.createElement(z,{label:`State`,placeholder:`Select a state`}),play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`,{name:/state/i}),`new`),await F(()=>N(P.getAllByRole(`option`)).toHaveLength(4))}},U={name:`Interaction: Selects the first match on Tab`,render:()=>M.createElement(z,{label:`State`,placeholder:`Select a state`}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`combobox`,{name:/state/i});await t.type(n,`mo`),await t.tab(),await F(()=>N(n).toHaveValue(`Montana`))}},W={name:`Interaction: Keeps the highlighted option in view`,render:()=>M.createElement(z,{label:`State`,placeholder:`Select a state`}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`combobox`,{name:/state/i})),await t.keyboard(`{ArrowDown>20/}`),await F(()=>{let e=P.getByRole(`option`,{name:`Maryland`}),t=e.closest(`.nds-field-listbox`).getBoundingClientRect(),{top:n,bottom:r}=e.getBoundingClientRect();N(n).toBeGreaterThanOrEqual(t.top),N(r).toBeLessThanOrEqual(t.bottom)})}},G=z.bind({}),G.args={label:`State`,value:`Colorado`},K=z.bind({}),K.args={label:`State`,placeholder:`Select a state`,startIcon:`map-pin`},q=z.bind({}),q.args={label:`State`,placeholder:`Select a state`,errors:[`Please select a state`]},J=z.bind({}),J.args={label:`State`,value:`Colorado`,isDisabled:!0},Y=z.bind({}),Y.args={label:`State`,placeholder:`Select a state`,renderHelperText:()=>M.createElement(`span`,null,`Where you currently live`)},X=()=>{let[e,t]=(0,M.useState)(``);return M.createElement(k,{label:`Country`,value:e,onChange:t,placeholder:`Select a country`,renderHelperText:()=>M.createElement(`span`,null,`Value: `,e||`(none)`)},M.createElement(k.Item,{value:`us`},`United States`),M.createElement(k.Item,{value:`ca`},`Canada`),M.createElement(k.Item,{value:`mx`,searchValue:`Mexico`},M.createElement(`strong`,null,`Mexico`)))},Z=()=>{let[e,t]=(0,M.useState)(``),[n,r]=(0,M.useState)(`(none)`);return M.createElement(k,{label:`Recipient`,value:e,onChange:t,renderHelperText:()=>M.createElement(`span`,null,`Last action: `,n)},M.createElement(k.Item,{value:`acme`},`Acme Corp`),M.createElement(k.Item,{value:`globex`},`Globex`),M.createElement(k.Item,{value:`initech`},`Initech`),M.createElement(k.Action,{label:`Add a new recipient`,onSelect:()=>r(`Add a new recipient`)}))},Q={name:`Interaction: Keeps the action when nothing matches`,render:()=>M.createElement(Z,null),play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`combobox`,{name:/recipient/i}),`zz`),await F(()=>N(P.getByRole(`option`)).toHaveTextContent(`Add a new recipient`))}},$=()=>{let[e,t]=(0,M.useState)(``),[n,r]=(0,M.useState)(``),[i,a]=(0,M.useState)(``);return M.createElement(`div`,{style:{display:`flex`,gap:`var(--space-m)`,maxWidth:900}},M.createElement(`div`,{style:{flex:1}},M.createElement(v,{label:`City`,value:i,onChange:a,placeholder:`Enter a city`})),M.createElement(`div`,{style:{flex:1}},M.createElement(k,{label:`State`,value:e,onChange:t,placeholder:`Select a state`},R.map(({value:e,label:t})=>M.createElement(k.Item,{key:e,value:e},t)))),M.createElement(`div`,{style:{flex:1}},M.createElement(h,{label:`Country`,value:n,onChange:r,placeholder:`Select a country`},M.createElement(h.Item,{value:`us`},`United States`),M.createElement(h.Item,{value:`ca`},`Canada`))))},$.parameters={docs:{description:{story:`Field.Combobox shares its shell, label and input box with Field.Text, and its dropdown with Field.Select.`}}},V.__docgenInfo={description:'`kind` sets the visual variant of the field. The `"borderless"` kind has no border\nuntil it is hovered, focused or has an error.',methods:[],displayName:`Kinds`},X.__docgenInfo={description:"`value` is what `onChange` receives; the input shows the item's text.\nUse `searchValue` when an item's children aren't a plain string.",methods:[],displayName:`ValuesAndSearchValue`},Z.__docgenInfo={description:"`Field.Combobox.Action` rows show after the options, even while filtering\nor when nothing matches. Picking one runs `onSelect` and keeps the selection.",methods:[],displayName:`WithAction`},$.__docgenInfo={description:``,methods:[],displayName:`SideBySide`},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value || "");
  return <FieldCombobox {...args} value={value} onChange={setValue}>
      {STATES.map(({
      value,
      label
    }) => <FieldCombobox.Item key={value} value={value}>
          {label}
        </FieldCombobox.Item>)}
    </FieldCombobox>;
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => {
  const [value, setValue] = useState("");
  return (
    // On a grey surface, so the borderless field's white box is visible
    <div className="bgColor--smokeGrey padding--all--l rounded--all">
      <div className="margin--bottom--l">
        <FieldCombobox id="combobox-kind-default" label="Default" kind="default" placeholder="Select a state" value={value} onChange={setValue}>
          {STATES.map(({
            value,
            label
          }) => <FieldCombobox.Item key={value} value={value}>
              {label}
            </FieldCombobox.Item>)}
        </FieldCombobox>
      </div>
      <div className="margin--bottom--l">
        <FieldCombobox id="combobox-kind-borderless" label="Borderless" kind="borderless" placeholder="Select a state" value={value} onChange={setValue}>
          {STATES.map(({
            value,
            label
          }) => <FieldCombobox.Item key={value} value={value}>
              {label}
            </FieldCombobox.Item>)}
        </FieldCombobox>
      </div>
    </div>
  );
}`,...V.parameters?.docs?.source},description:{story:'`kind` sets the visual variant of the field. The `"borderless"` kind has no border\nuntil it is hovered, focused or has an error.',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "Interaction: Filters as you type",
  render: () => <Template label="State" placeholder="Select a state" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole("combobox", {
      name: /state/i
    }), "new");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(4));
  }
}`,...H.parameters?.docs?.source},description:{story:`Interaction test that types into the Field.Combobox so Chromatic can
snapshot the filtered dropdown. Options render in a dropdown layer,
queried via \`screen\`.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "Interaction: Selects the first match on Tab",
  render: () => <Template label="State" placeholder="Select a state" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    const input = canvas.getByRole("combobox", {
      name: /state/i
    });
    await userEvent.type(input, "mo");
    await userEvent.tab();
    await waitFor(() => expect(input).toHaveValue("Montana"));
  }
}`,...U.parameters?.docs?.source},description:{story:`Interaction test for the keyboard selection flow: typing highlights the
first match, and Tab selects it.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "Interaction: Keeps the highlighted option in view",
  render: () => <Template label="State" placeholder="Select a state" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("combobox", {
      name: /state/i
    }));
    await userEvent.keyboard("{ArrowDown>20/}");
    await waitFor(() => {
      const option = screen.getByRole("option", {
        name: "Maryland"
      });
      // Measure against the visible dropdown, not the full height of the list
      const layer = option.closest(".nds-field-listbox").getBoundingClientRect();
      const {
        top,
        bottom
      } = option.getBoundingClientRect();
      expect(top).toBeGreaterThanOrEqual(layer.top);
      expect(bottom).toBeLessThanOrEqual(layer.bottom);
    });
  }
}`,...W.parameters?.docs?.source},description:{story:`Interaction test that arrows past the visible options, checking the
dropdown scrolls to keep the highlighted option in view.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value || "");
  return <FieldCombobox {...args} value={value} onChange={setValue}>
      {STATES.map(({
      value,
      label
    }) => <FieldCombobox.Item key={value} value={value}>
          {label}
        </FieldCombobox.Item>)}
    </FieldCombobox>;
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value || "");
  return <FieldCombobox {...args} value={value} onChange={setValue}>
      {STATES.map(({
      value,
      label
    }) => <FieldCombobox.Item key={value} value={value}>
          {label}
        </FieldCombobox.Item>)}
    </FieldCombobox>;
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value || "");
  return <FieldCombobox {...args} value={value} onChange={setValue}>
      {STATES.map(({
      value,
      label
    }) => <FieldCombobox.Item key={value} value={value}>
          {label}
        </FieldCombobox.Item>)}
    </FieldCombobox>;
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value || "");
  return <FieldCombobox {...args} value={value} onChange={setValue}>
      {STATES.map(({
      value,
      label
    }) => <FieldCombobox.Item key={value} value={value}>
          {label}
        </FieldCombobox.Item>)}
    </FieldCombobox>;
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value || "");
  return <FieldCombobox {...args} value={value} onChange={setValue}>
      {STATES.map(({
      value,
      label
    }) => <FieldCombobox.Item key={value} value={value}>
          {label}
        </FieldCombobox.Item>)}
    </FieldCombobox>;
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`() => {
  const [value, setValue] = useState("");
  return <FieldCombobox label="Country" value={value} onChange={setValue} placeholder="Select a country" renderHelperText={() => <span>Value: {value || "(none)"}</span>}>
      <FieldCombobox.Item value="us">United States</FieldCombobox.Item>
      <FieldCombobox.Item value="ca">Canada</FieldCombobox.Item>
      <FieldCombobox.Item value="mx" searchValue="Mexico">
        <strong>Mexico</strong>
      </FieldCombobox.Item>
    </FieldCombobox>;
}`,...X.parameters?.docs?.source},description:{story:"`value` is what `onChange` receives; the input shows the item's text.\nUse `searchValue` when an item's children aren't a plain string.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  const [value, setValue] = useState("");
  const [lastAction, setLastAction] = useState("(none)");
  return <FieldCombobox label="Recipient" value={value} onChange={setValue} renderHelperText={() => <span>Last action: {lastAction}</span>}>
      <FieldCombobox.Item value="acme">Acme Corp</FieldCombobox.Item>
      <FieldCombobox.Item value="globex">Globex</FieldCombobox.Item>
      <FieldCombobox.Item value="initech">Initech</FieldCombobox.Item>
      <FieldCombobox.Action label="Add a new recipient" onSelect={() => setLastAction("Add a new recipient")} />
    </FieldCombobox>;
}`,...Z.parameters?.docs?.source},description:{story:"`Field.Combobox.Action` rows show after the options, even while filtering\nor when nothing matches. Picking one runs `onSelect` and keeps the selection.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: "Interaction: Keeps the action when nothing matches",
  render: () => <WithAction />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole("combobox", {
      name: /recipient/i
    }), "zz");
    await waitFor(() => expect(screen.getByRole("option")).toHaveTextContent("Add a new recipient"));
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`() => {
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  return <div style={{
    display: "flex",
    gap: "var(--space-m)",
    maxWidth: 900
  }}>
      <div style={{
      flex: 1
    }}>
        <FieldText label="City" value={city} onChange={setCity} placeholder="Enter a city" />
      </div>
      <div style={{
      flex: 1
    }}>
        <FieldCombobox label="State" value={state} onChange={setState} placeholder="Select a state">
          {STATES.map(({
          value,
          label
        }) => <FieldCombobox.Item key={value} value={value}>
              {label}
            </FieldCombobox.Item>)}
        </FieldCombobox>
      </div>
      <div style={{
      flex: 1
    }}>
        <FieldSelect label="Country" value={country} onChange={setCountry} placeholder="Select a country">
          <FieldSelect.Item value="us">United States</FieldSelect.Item>
          <FieldSelect.Item value="ca">Canada</FieldSelect.Item>
        </FieldSelect>
      </div>
    </div>;
}`,...$.parameters?.docs?.source}}},re=[`Overview`,`Kinds`,`Filters`,`SelectsOnTab`,`ScrollsToHighlight`,`WithValue`,`WithStartIcon`,`WithErrors`,`Disabled`,`WithHelperText`,`ValuesAndSearchValue`,`WithAction`,`KeepsActionWhenNothingMatches`,`SideBySide`]}))();export{J as Disabled,H as Filters,Q as KeepsActionWhenNothingMatches,V as Kinds,B as Overview,W as ScrollsToHighlight,U as SelectsOnTab,$ as SideBySide,X as ValuesAndSearchValue,Z as WithAction,q as WithErrors,Y as WithHelperText,K as WithStartIcon,G as WithValue,re as __namedExportsOrder,L as default};