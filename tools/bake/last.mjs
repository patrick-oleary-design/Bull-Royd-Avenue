var Ii=[.14,.44],Li=[.56,.86],Di=r=>({lights:[{x:Ii,y:[.455,.945],glass:r},{x:Li,y:[.455,.945],glass:r}],panels:[{x:Ii,y:[.1,.405],raised:!0},{x:Li,y:[.1,.405],raised:!0}]}),Xn=r=>{let e=(.72-.075*(r-1))/r;return{panels:[{x:[.14,.86],y:[.635,.945]},...Array.from({length:r},(n,i)=>({x:[.14+i*(e+.075),.14+i*(e+.075)+e],y:[.095,.525]}))]}},Ui=(r,t)=>({proud:!0,lights:[{x:[.27,.73],y:[.5,.79],arch:.05,glass:r},{x:[.27,.73],y:[.17,.33],glass:t}]}),Ni=r=>({proud:!0,lights:[{x:[.15,.85],y:[.46,.93],glass:r}],panels:[{x:[.17,.83],y:[.09,.37],mouldings:3}]});var Fi={size:[1809,1206],heights:{H0:2.579,F1:2.683,H1:2.602,rail1:1.925,eave1:2.373,arch:1.961,door0:1.938,bay_sill:.658,bay_head:2.049,bay_x0:3.317,bay_x1:4.95,din_sill:.7,din_head:2.044,kit_sill:1.019,kit_head:1.993,b2_sill:.653,b2_head:1.961,b2_x0:3.444,b2_x1:5.044,b3_sill:.679,b3_head:1.873,b3_x0:.545,b3_x1:1.567,b1_sill:.743,wr:5.529,b1_head:2.206,R:.183,G:.177,st0:5.112,breastD:5.61,ward1:2.607,lw_z1:4.716,lw_y0:1.754,sw_z0:2.69,sw_y0:2.935,dz0:2.975,dz1:3.736,ax0:2.858,ax1:5.468,kx0:.631,kx1:1.622,b1_x1:4.711,cz0:4.802,cz1:6.078,wz1:1.071,wz2:2.473,hdx0:.891,lens:877.678,nz:3.391,ny:1.595,nx1:1.163,lx:1.313,wcz:2.45,sw_z1:3.346,sw_h:4.072,post0:1.198,topnewel:.969},cameras:{through:{at:[5.081,.91,.444],yaw:147.42,pitch:.76,roll:.08,f:877.3},living:{at:[2.511,.97,4.291],yaw:228.92,pitch:-.55,roll:-.1,f:877.7},dining:{at:[2.751,1.016,3.389],yaw:-45.3,pitch:-.5,roll:-.1,f:878},kitchen:{at:[.706,1.089,1.928],yaw:-36.13,pitch:.12,roll:-.46,f:877.6},bed1:{at:[2.474,3.764,3.513],yaw:-41.96,pitch:.93,roll:-.14,f:877.8},bed2:{at:[2.614,3.663,4.106],yaw:227.49,pitch:-.5,roll:-.25,f:878.1},bed3:{at:[1.944,3.628,5.222],yaw:135.14,pitch:.38,roll:.04,f:877.7},hall:{at:[1.332,.866,5.893],yaw:36.21,pitch:1.07,roll:1.41,f:877.6},landing:{at:[1.548,3.604,4.328],yaw:36.5,pitch:1.28,roll:-.19,f:877.3},front:{at:[.241,1.701,12.706],yaw:-21.64,pitch:7.15,roll:1.98,f:849.9},back:{at:[1.319,1.62,-7.897],yaw:192.05,pitch:.86,roll:-.49,f:848.4}},outside:{gf:-.342,gb:-.343,eave:4.869,apex:6.166,ridge:7.504,rx:3.693,plinth:.12,doorh:1.989,canopy:2.226,cw0:.158,cw1:.631,cws:1.462,cwh:2.03,b1s:.737,b1h:1.877,rx0:3.31,rx1:4.82,b2h:1.835,b3h:1.866,chim:9.073,eo:.348,canz:.323}};var vt=0,$t=2.59,et=2.78,En=et+2.55,mt=-.34,wt=7.03,le=7.42,ot=.22,yt=2.19,Dt=2.29,ut=6.08,We=6.06,Q=(r,t,e,n)=>[[r,t],[e,t],[e,n],[r,n]],lt={x:.79,start:5.11,going:.19,turn:3.4,back:2.53,edge:1.17},Wt=4.67,wn="#f3e7cb",Jn={colour:"#e0914c",in:{1996:{colour:wn}}},an={finish:"teal",in:{1996:{finish:"lilies"}}},Pr={finish:"lace",in:{1996:{finish:"bouquets"}}},xe={blue:"#435cc9",lime:"#bde64a",curtain:"#3a51b4",pale:"#a9cdea"},Ir=[{id:"porch",name:"Porch",level:"ground",outline:Q(1.16,6.42,yt,le),skirting:!0},{id:"hall-cupboard",name:"Coat cupboard",level:"ground",outline:Q(0,6.42,1.06,le)},{id:"hall",name:"Hall",level:"ground",skirting:!0,pictureRail:1.98,carpet:"pile",paint:Jn,outline:[[.9,2.86],[yt,2.86],[yt,6.3],[0,6.3],[0,lt.turn],[.9,lt.turn]],ceilingOutline:[[lt.edge,2.86],[yt,2.86],[yt,6.3],[0,6.3],[0,Wt],[lt.edge,Wt]],walls:[{from:[.9,2.86],to:[.98,2.86],y0:vt,y1:2.4},{from:[.98,2.86],to:[lt.edge,2.86],y0:vt,y1:2.58},{from:[lt.edge,2.86],to:[yt,2.86],y0:vt,y1:$t},{from:[yt,2.86],to:[yt,6.3],y0:vt,y1:$t},{from:[yt,6.3],to:[0,6.3],y0:vt,y1:$t},{from:[0,6.3],to:[0,lt.start],y0:vt,y1:$t},{from:[0,lt.start],to:[0,Wt],y0:vt,y1:$t,plain:!0},{from:[0,Wt],to:[0,lt.turn],y0:vt,y1:et,plain:!0},{from:[0,lt.turn],to:[0,lt.back],y0:1.66,y1:et,plain:!0},{from:[0,lt.back],to:[lt.x,lt.back],y0:1.66,y1:et,plain:!0},{from:[lt.x,lt.back],to:[.98,lt.back],y0:2.4,y1:et,plain:!0},{from:[.98,lt.back],to:[lt.edge,lt.back],y0:2.588,y1:et,plain:!0},{from:[.9,lt.turn],to:[.9,2.86],y0:vt,y1:2.35},{from:[lt.x,lt.turn],to:[.9,lt.turn],y0:vt,y1:2.2},{from:[lt.edge,Wt],to:[0,Wt],y0:$t,y1:et},{from:[lt.edge,lt.back],to:[lt.edge,Wt],y0:$t,y1:et}]},{id:"kitchen",name:"Kitchen",level:"ground",skirting:!0,outline:[[0,0],[yt,0],[yt,2.75],[.9,2.75],[.9,2.41],[0,2.41]]},{id:"dining",name:"Dining room",level:"ground",skirting:!0,carpet:"sprigs",coving:.1,paint:{colour:wn},coats:[[[ut,0],[ut,1.04]],[[ut,1.04],[5.61,1.04]],[[5.61,1.04],[5.61,2.71]],[[5.61,2.71],[ut,2.71]],[[ut,2.71],[ut,3.75]]].map(([r,t])=>({from:r,to:t,...an})),outline:[[Dt,0],[ut,0],[ut,1.04],[5.61,1.04],[5.61,2.71],[ut,2.71],[ut,3.75],[Dt,3.75]]},{id:"living",name:"Living room",level:"ground",skirting:!0,carpet:"sprigs",coving:.1,paint:{colour:wn},coats:[{from:[ut,3.87],to:[ut,4.8],...an},{from:[ut,4.8],to:[5.56,4.8],...an},{from:[5.56,4.8],to:[5.56,6.08],...Pr},{from:[5.56,6.08],to:[ut,6.08],...an},{from:[ut,6.08],to:[ut,wt],...an}],outline:[[Dt,3.87],[ut,3.87],[ut,4.8],[5.56,4.8],[5.56,6.08],[ut,6.08],[ut,wt],[Dt,wt]]},{id:"bay",name:"Living room",level:"ground",skirting:!0,carpet:"sprigs",paint:{colour:wn},ceiling:2.04,sure:"photo",outline:[[3.35,wt],[4.97,wt],[4.5,7.44],[3.82,7.44]]},{id:"landing",name:"Landing",level:"first",skirting:!0,pictureRail:1.92,carpet:"pile",paint:{...Jn,sure:"guess",note:"The same colours as the hall, carried on upstairs. Was it?"},slopes:[{side:"left",line:0}],outline:[[1.29,1.62],[yt,1.62],[yt,Wt],[0,Wt],[0,lt.back],[1.29,lt.back]],floorOutline:[[1.29,1.62],[yt,1.62],[yt,Wt],[lt.edge,Wt],[lt.edge,lt.back],[1.29,lt.back]],void:{x:[0,lt.edge],z:[lt.back,Wt]}},{id:"bathroom",name:"Bathroom",level:"first",outline:Q(0,0,yt,1.5),slopes:[{side:"left",line:0},{side:"back",line:0}]},{id:"toilet",name:"Toilet",level:"first",outline:Q(0,1.62,1.18,2.41),slopes:[{side:"left",line:0}]},{id:"bedroom-1",name:"Bedroom 1",level:"first",skirting:!0,pictureRail:1.92,paint:{colour:"#b7b9bd"},coats:[{from:[Dt,0],to:[Dt,3.75],finish:"ditsy"}],outline:Q(Dt,0,We,3.75),slopes:[{side:"back",line:0}]},{id:"bedroom-2",name:"Bedroom 2",level:"first",skirting:!0,pictureRail:1.92,paint:{colour:xe.blue,trim:xe.lime,rail:xe.blue,in:{1996:{colour:xe.pale}}},slopes:[{side:"front",line:wt}],outline:[[Dt,3.87],[We,3.87],[We,4.8],[5.56,4.8],[5.56,6.08],[We,6.08],[We,wt],[Dt,wt]]},{id:"bedroom-3",name:"Bedroom 3",level:"first",skirting:!0,pictureRail:1.92,paint:{colour:"#efa9bb",above:{colour:"#f6f4ef"}},outline:Q(0,4.8,yt,le),slopes:[{side:"left",line:0}],sure:"photo",note:"The plan draws the front flush upstairs and gives 2.27 m deep. The photos show the gable wing steps forward on both floors, so it is 2.62 m here."}],Xi="#b08d3e",Oi="#eff1f0",qn={...Di("etched"),finish:"pine",handle:{kind:"lever",y:.42,colour:Xi}},cn=r=>({...Xn(r),finish:"pine",handle:{kind:"lever",y:.555,colour:Xi}}),Lr={...Xn(2),finish:"pine",handle:{kind:"knob",y:.5,colour:"#4a3a22"}},kt=(r,t,e,n,i,s,o)=>({id:r,kind:t,level:e,near:[[n[0],i[0]],[n[1],i[0]]],far:[[n[0],i[1]],[n[1],i[1]]],y:e==="first"?[et+s[0],et+s[1]]:s,...o}),pe=(r,t,e,n,i,s,o)=>({id:r,kind:t,level:e,near:[[n[0],i[0]],[n[0],i[1]]],far:[[n[1],i[0]],[n[1],i[1]]],y:e==="first"?[et+s[0],et+s[1]]:s,...o}),me=1.98,Yn=[.33,.67],Dr=[kt("front-door","door","ground",[1.27,2.06],[le,le+ot],[0,2],{sure:"photo",name:"front door",leaf:{...Ui("vine","vineLow"),colour:Oi,letterbox:.425,handle:{kind:"lever",y:.5,colour:"#c9b06a"}},hinge:1,open:88,shut:!0,outside:!0,shutsFrom:"hall"}),kt("porch-door","door","ground",[1.27,2.06],[6.3,6.42],[0,me],{sure:"photo",name:"porch door",leaf:qn,hinge:1,open:88}),kt("hall-cupboard-door","door","ground",[.18,.93],[6.3,6.42],[0,me],{sure:"plan",name:"coat cupboard",leaf:Lr,hinge:0,open:96,shut:!0}),kt("hall-cupboard-window","window","ground",[.2,.7],[le,le+ot],[1.46,2],{sure:"photo",openers:[0],ledge:!0}),pe("hall-dining-door","door","ground",[Dt,yt],[2.96,3.71],[0,me],{sure:"photo",name:"dining room door",leaf:qn,hinge:0,open:168,note:"The plan opens this into the hall. In the tour it sits flush on the dining room side, so it opens that way, right back against the wall: it has to, to get past the sofa."}),kt("kitchen-door","door","ground",[.91,1.65],[2.75,2.86],[0,me],{sure:"photo",name:"kitchen door",leaf:qn,hinge:1,open:90}),pe("side-door","door","ground",[0,-ot],[1.3,2.1],[0,2],{sure:"photo",name:"side door",leaf:{...Ni("rippled"),colour:Oi,handle:{kind:"lever",y:.5,colour:"#c9a95a"}},hinge:0,open:88,shut:!0,outside:!0}),kt("kitchen-window","window","ground",[.63,1.62],[0,-ot],[1.02,1.99],{sure:"photo",uprights:[.5],openers:[0],ledge:!0,hood:"dash"}),kt("dining-window","window","ground",[3.36,4.94],[0,-ot],[.7,2.04],{sure:"photo",uprights:Yn,openers:[1],ledge:!0,hood:"dash"}),kt("arch","arch","ground",[2.86,5.47],[3.75,3.87],[0,1.96],{sure:"photo",carpet:"sprigs",lining:{finish:"pine"},note:"The plan draws this 2.16 m wide. In the photos it is 2.6 m."}),pe("hatch","arch","ground",[Dt,yt],[.13,.66],[.91,1.22],{sure:"photo",note:"Blocked up in the tour, but its frame is still there on the dining room side."}),kt("bay","arch","ground",[3.35,4.97],[wt,wt],[0,2.04],{sure:"photo"}),{id:"bay-left",kind:"window",level:"ground",near:[[3.4,7.0736],[3.77,7.3964]],far:[[3.29,7.2797],[3.6694,7.5385]],y:[.66,2],sure:"photo"},{id:"bay-middle",kind:"window",openers:[0],level:"ground",near:[[3.87,7.44],[4.45,7.44]],far:[[3.87,7.6],[4.45,7.6]],y:[.66,2],sure:"photo"},{id:"bay-right",kind:"window",level:"ground",near:[[4.92,7.0736],[4.55,7.3964]],far:[[5.03,7.2797],[4.6506,7.5385]],y:[.66,2],sure:"photo"},kt("bathroom-door","door","first",[1.39,2.12],[1.5,1.62],[0,me],{sure:"photo",name:"bathroom door",leaf:cn(2),hinge:1,open:88,note:"The plan hangs it from the other side. The photo shows the hinges on the right."}),pe("toilet-door","door","first",[1.18,1.29],[1.69,2.33],[0,me],{sure:"plan",name:"toilet door",leaf:cn(2),hinge:0,open:88}),pe("bedroom-1-door","door","first",[Dt,yt],[2.87,3.63],[0,me],{sure:"photo",name:"Bedroom 1 door",leaf:cn(3),hinge:1,open:93,note:"The plan has it a metre further back, opposite the toilet. Patrick marked where it really was: next to Bedroom 2\u2019s."}),pe("bedroom-2-door","door","first",[Dt,yt],[3.92,4.66],[0,me],{sure:"plan",name:"Bedroom 2 door",leaf:cn(3),hinge:1,open:92,note:"Straight out into the room: any further and it would hit the bunk beds."}),kt("bedroom-3-door","door","first",[1.27,2.04],[4.8,Wt],[0,me],{sure:"plan",name:"Bedroom 3 door",leaf:cn(3),hinge:1,open:88}),pe("bathroom-window","window","first",[0,-ot],[.74,1.28],[1.05,1.98],{sure:"photo",openers:[0],frosted:!0,ledge:!0}),pe("toilet-window","window","first",[0,-ot],[1.75,2.17],[1.15,1.98],{sure:"photo",openers:[0],frosted:!0,ledge:!0}),pe("stair-window","window","first",[0,-ot],[2.68,3.34],[.16,1.29],{sure:"photo",openers:[0],ledge:!0,hood:"dash",note:"The plan puts this 65 cm nearer the street. In the photos it is right in the corner, over the turn of the stairs."}),kt("bedroom-1-window","window","first",[3.36,4.94],[0,-ot],[.74,1.95],{sure:"photo",uprights:Yn,openers:[1],ledge:!0}),kt("bedroom-2-window","window","first",[3.44,5.04],[wt,wt+.21],[.65,1.92],{sure:"photo",uprights:Yn,openers:[1],ledge:!0,lining:{colour:xe.lime,in:{1996:{}}}}),kt("bedroom-3-window","window","first",[.53,1.57],[le,le+ot],[.67,1.87],{sure:"photo",openers:[0],ledge:!0,hood:"dash",note:"One big pane in the 2008 street picture. The top opener came later."})],$=(r,t,e,n,i,s,o,a={})=>({id:r,kind:t,layer:e,outline:n,y0:i,y1:s,sure:o,...a}),Ur=(r,t,e)=>Array.from({length:10},(n,i)=>[r+Math.cos(i/10*2*Math.PI)*e,t+Math.sin(i/10*2*Math.PI)*e]),he=[$("wardrobes","built-in","first",Q(5.46,0,We,3.75),et,et+2.3,"photo"),$("bathroom-cupboard","built-in","first",Q(1.58,0,yt,.6),et,et+2.05,"photo"),$("boxed-corner","structure","first",Q(1.87,6.7,yt,le),5.09,En,"guess",{tone:"ceiling"}),$("worktop-side","fitting","ground",Q(0,0,.6,.6),vt,.91,"plan"),$("worktop-sink","fitting","ground",Q(.6,0,1.66,.6),vt,.91,"plan"),$("worktop-long","fitting","ground",Q(1.66,0,yt,2.7),vt,.91,"plan"),$("cooker","fitting","ground",Q(0,.62,.58,1.2),vt,.91,"plan"),$("bath","fitting","first",Q(0,0,1.56,.6),et,et+.55,"plan"),$("basin","fitting","first",Q(0,.78,.44,1.36),et,et+.85,"plan"),$("toilet-pan","fitting","first",[[.2,1.86],[.56,1.86],[.66,1.94],[.66,2.12],[.56,2.2],[.2,2.2]],et,et+.42,"plan"),$("toilet-cistern","fitting","first",Q(0,1.82,.2,2.24),et,et+.85,"plan"),$("front-surround","fitting","ground",Q(5.4,4.77,5.56,6.13),vt,.875,"photo",{finish:"buffstone",hollows:[{from:[5.4,4.77],to:[5.4,6.13],in:[{s:[.13,.31],y:[.36,.56],rise:.03,deep:.1},{s:[.41,.99],y:[.045,.69],rise:.055,deep:.1,finish:"crazy"},{s:[1.09,1.27],y:[.36,.56],rise:.03,deep:.1}]}]}),$("front-shelf","fitting","ground",Q(5.355,4.73,5.56,6.17),.875,.915,"photo",{finish:"buffslab"}),$("front-hearth","fitting","ground",[[5.4,4.88],[5.13,4.92],[5.13,6.06],[5.4,6.12]],vt,.045,"photo",{finish:"buffslab"}),$("low-unit","fitting","ground",Q(5.42,3.87,ut,4.77),vt,.36,"photo",{finish:"buffstone",hollows:[{from:[5.42,3.87],to:[5.42,4.77],in:[{s:[.32,.67],y:[.05,.345],deep:.36,finish:"buffslab"}]}]}),$("low-unit-top","fitting","ground",Q(5.39,3.87,ut,4.77),.36,.4,"photo",{finish:"buffslab"}),$("corner-unit","fitting","ground",[[5.47,6.13],[5.2,6.6],[5.14,wt],[ut,wt],[ut,6.08],[5.56,6.08],[5.56,6.13]],vt,.36,"photo",{finish:"buffstone",hollows:[{from:[5.47,6.13],to:[5.2,6.6],in:[{s:[.07,.46],y:[.1,.29],deep:.02,finish:"buffslab"}]}]}),$("corner-unit-top","fitting","ground",[[5.45,6.13],[5.17,6.59],[5.11,wt],[ut,wt],[ut,6.08],[5.56,6.08],[5.56,6.13]],.36,.4,"photo",{finish:"buffslab"}),$("back-surround","fitting","ground",Q(5.45,1.02,5.61,2.74),vt,.87,"photo",{finish:"buffstone",hollows:[{from:[5.45,1.02],to:[5.45,2.74],in:[{s:[.12,.3],y:[.44,.66],rise:.03,deep:.1},{s:[.41,1.34],y:[.045,.79],deep:.06,finish:"crazy"},{s:[1.42,1.6],y:[.44,.66],rise:.03,deep:.1}]}]}),$("back-shelf","fitting","ground",Q(5.4,.98,5.61,2.79),.87,.91,"photo",{finish:"buffslab"}),$("back-hearth","fitting","ground",[[5.45,1.2],[5.19,1.25],[5.19,2.5],[5.45,2.55]],vt,.045,"photo",{finish:"crazy"}),$("cabinet","fitting","ground",Q(5.67,3.03,ut,3.73),vt,.78,"photo",{finish:"pine"}),$("cabinet-top","fitting","ground",Q(5.64,3.01,ut,3.75),.78,.8,"photo",{colour:"#4a2a1c"}),$("dining-lintel","structure","ground",Q(3.28,.001,5.02,.035),2.03,2.125,"photo",{finish:"pine"}),$("dining-sill","structure","ground",Q(3.24,.001,5.06,.1),.66,.702,"photo",{finish:"pine"}),$("bay-sill","structure","ground",[[3.36,7.035],[3.823,7.436],[4.497,7.436],[4.96,7.035],[4.83,7.035],[4.455,7.345],[3.865,7.345],[3.49,7.035]],.628,.662,"photo",{finish:"pine"}),$("front-step-top","outside","out",Q(1.12,7.64,2.41,8.35),mt,-.07,"photo",{finish:"flag",step:!0}),$("front-step","outside","out",Q(.8,7.64,1.12,8.35),mt,-.2,"photo",{finish:"flag",step:!0}),$("side-step","outside","out",Q(-.52,1.25,-ot,2.15),mt,-.12,"photo",{finish:"flag",step:!0,note:"There are steps by the wall in the 2008 street picture."}),$("side-step-low","outside","out",Q(-.82,1.25,-.52,2.15),mt,-.23,"photo",{finish:"flag",step:!0}),$("canopy","outside","out",Q(-.12,7.64,2.38,7.96),2.2,2.32,"photo",{colour:"#e9e9e6"}),$("canopy-lead","outside","out",Q(-.15,7.64,2.41,7.99),2.32,2.345,"photo",{colour:"#a7abad"}),...[.02,1.13,2.24].map((r,t)=>$(`canopy-bracket-${t}`,"outside","out",Q(r,7.64,r+.07,7.84),2.06,2.2,"photo",{colour:"#dfe0dc"})),$("bay-moulding","outside","ground",[[3.06,7.24],[3.7,7.7],[4.62,7.7],[5.26,7.24]],2.24,2.34,"photo",{colour:"#e9e9e6"}),$("bay-lead","outside","ground",[[3.03,7.24],[3.69,7.72],[4.63,7.72],[5.29,7.24]],2.34,2.365,"photo",{colour:"#a7abad"}),$("bay-ledge","outside","ground",[[3.1,7.24],[3.71,7.68],[4.61,7.68],[5.22,7.24],[5.0882,7.24],[4.56,7.6],[3.76,7.6],[3.2318,7.24]],.6,.655,"photo",{colour:"#eceded"}),$("garage-roof","outside","out",Q(-4.25,2.95,-1.55,8.06),1.86,1.9,"photo",{colour:"#5b5853"}),$("garage-door","outside","out",Q(-3.92,8,-1.88,8.03),mt,1.62,"photo",{finish:"ribbed"}),...[-4.17,-1.88].map((r,t)=>$(`garage-post-${t}`,"outside","out",Q(r,8,r+.25,8.05),mt,1.62,"photo",{colour:"#5a2f2c"})),$("garage-board","outside","out",Q(-4.25,8,-1.55,8.09),1.62,1.95,"photo",{colour:"#5a2f2c"}),$("garage","outside","out",Q(-4.15,3,-1.65,8),mt,1.86,"photo",{finish:"dash",note:"Position from the aerial photo. There in 2001 too."}),$("chimney","outside","roof",Q(5.93,3.1,6.63,3.92),7.2,9,"photo",{finish:"dash"}),$("chimney-cap","outside","roof",Q(5.87,3.04,6.69,3.98),9,9.08,"photo",{finish:"dressing"}),...[3.28,3.56].flatMap((r,t)=>[6.1,6.36].map((e,n)=>$(`chimney-pot-${t}${n}`,"outside","roof",Ur(e,r,.1),9.08,9.42,"photo",{colour:"#a5583f"}))),$("kitchen-chimney","outside","roof",Q(.15,.5,.6,1.05),5.34,6.45,"photo",{finish:"dash"}),$("kitchen-chimney-cap","outside","roof",Q(.08,.43,.67,1.12),6.45,6.53,"photo",{finish:"dressing"})],Xe=(r,t,e,n,i,s={})=>t.slice(1).map((o,a)=>{let c=t[a],l=Math.hypot(o[0]-c[0],o[1]-c[1]),h=-(o[1]-c[1])/l*(e/2),d=(o[0]-c[0])/l*(e/2);return $(`${r}-${a+1}`,"outside","out",[[c[0]-h,c[1]-d],[o[0]-h,o[1]-d],[o[0]+h,o[1]+d],[c[0]+h,c[1]+d]],mt,mt+n,i,s)});he.push(...Xe("garden-wall",[[-4.2,2.9],[-3.4,0],[-2,-3.3],[-.5,-7.5],[.5,-10.8]],.22,1.1,"photo",{finish:"walling"}),...Xe("garden-fence",[[6.3,-.24],[5.75,-2],[5.35,-5],[4.95,-8],[4.8,-10.8]],.06,1.7,"photo",{finish:"fence",era:"2000"}),$("gatepost-house","outside","out",Q(-.32,7.53,-.235,7.61),mt,mt+1.3,"photo",{finish:"darkwood"}),$("gatepost-garage","outside","out",Q(-1.645,7.53,-1.565,7.61),mt,mt+1.3,"photo",{finish:"darkwood"}),$("kerb-left","outside","out",Q(-24,16.28,-5.6,16.4),mt,mt+.07,"photo",{finish:"flag",soft:!0}),$("kerb-right","outside","out",Q(-.7,16.28,24,16.4),mt,mt+.07,"photo",{finish:"flag",soft:!0}),...Xe("front-hedge",[[-.6,12.9],[5.9,12.9],[6.3,7.4]],.6,.95,"photo",{finish:"hedge"}),...Xe("drive-hedge",[[-4.9,8],[-5.8,13]],.7,1.1,"photo",{finish:"hedge"}));var Bi=(r,t,e,n={})=>t.slice(1).map((i,s)=>{let o=t[s],a=Math.hypot(i[0]-o[0],i[1]-o[1]);return{id:`${r}-${s+1}`,kind:"picket-fence",layer:"out",at:[(o[0]+i[0])/2,(o[1]+i[1])/2],y:mt,yaw:Math.atan2(o[1]-i[1],i[0]-o[0])*180/Math.PI,size:[a,e],sure:"photo",solid:[a/2,.05,.03,e],...n}}),zi=r=>{let t=[r,[-2,-3.3],[-.5,-7.5],[.5,-10.74]];return[...t.map(([e,n])=>[e+.12,n]),...t.reverse().map(([e,n])=>[e+1.12,n])]},ve=r=>[2*(ut+.2)-r[0],r[1]],hn=[[-ot,-ot],[ut+.2,-ot],[ut+.2,7.24],[2.41,7.24],[2.41,7.64],[-ot,7.64]],Nr=hn.map(ve);he.push($("next-door","outside","out",Nr,mt,4.95,"photo",{finish:"dash"}),$("other-side","outside","out",[[-6.4,1.4],[-4.6,-2.9],[-3.1,-7.4],[-8.6,-10.6],[-12.6,-1.4]],mt,3.9,"guess",{finish:"dash",roof:{rise:2.7,finish:"tiles"}}));var ki=(r,t,e,n)=>Array.from({length:16},(i,s)=>{let o=-.04+s*.312,a=s%2?.2:.29,c=Math.min(4.9,o+.312),l=$(`${r}-${s}`,"outside",s<9?"ground":"first",e>0?Q(t,7.64,t+a,7.652):Q(t-a,7.64,t,7.652),o,c,"photo",{finish:"dressing"});return n?[l,$(`${r}-side-${s}`,"outside",s<9?"ground":"first",Q(t-.012,7.652-(.49-a),t,7.652),o,c,"photo",{finish:"dressing"})]:[l]}).flat(),qi=[...ki("corner-left",-ot,1,!0),...ki("corner-right",2.41,-1,!1),$("kneeler-left","outside","first",Q(-.42,7.64,.2,7.7),4.62,4.9,"photo",{finish:"dressing"}),$("kneeler-right","outside","first",Q(1.99,7.64,2.62,7.7),4.62,4.9,"photo",{finish:"dressing"})];he.push(...qi);var Fr=r=>({...r,id:`${r.id}-next`,layer:"out",outline:r.outline.map(ve)});he.push(...[...qi,...he.filter(r=>/^(canopy|bay-)/.test(r.id))].filter(r=>!r.id.includes("-side-")).map(Fr));var Ge=(r,t,e,n,i,s,o,a,c="#39434a")=>{let[l,h]=[ve([e,0])[0],ve([t,0])[0]],d=(h-l)/a,f=(M,R)=>o>0?[s+M,s+R]:[s-R,s-M],[p,m]=f(.001,.025),[y,x]=f(.02,.028);return[$(`${r}-frame`,"outside","out",Q(l,p,h,m),n,i,"photo",{colour:"#eef0ef"}),...Array.from({length:a},(M,R)=>$(`${r}-glass-${R}`,"outside","out",Q(l+R*d+.06,y,l+(R+1)*d-.06,x),n+.07,i-.07,"photo",{colour:c})),$(`${r}-ledge`,"outside","out",Q(l-.05,f(0,.06)[0],h+.05,f(0,.06)[1]),n-.05,n,"photo",{colour:"#eceded"})]};he.push(...Ge("next-bed-2",3.44,5.04,et+.65,et+1.92,7.24,1,3),...Ge("next-bed-3",.53,1.57,et+.67,et+1.87,7.64,1,1),...Ge("next-door-door",1.27,2.06,0,2,7.64,1,1,"#e4e6e5"),...Ge("next-bed-1",3.36,4.94,et+.74,et+1.95,-ot,-1,3),...Ge("next-dining",3.36,4.94,.7,2.04,-ot,-1,3),...Ge("next-kitchen",.63,1.62,1.02,1.99,-ot,-1,2),$("next-bay-stone","outside","out",[[3.2318,7.24],[3.76,7.6],[4.56,7.6],[5.0882,7.24]].map(ve),mt,.6,"photo",{finish:"walling"}),$("next-bay","outside","out",[[3.2318,7.24],[3.76,7.6],[4.56,7.6],[5.0882,7.24]].map(ve),.6,2.24,"photo",{colour:"#eef0ef"}),...[[[3.2318,7.24],[3.76,7.6]],[[4.56,7.6],[5.0882,7.24]]].map(([r,t],e)=>{let n=[t[0]-r[0],t[1]-r[1]],i=Math.hypot(n[0],n[1]),s=[-n[1]/i,n[0]/i],o=(a,c)=>[r[0]+n[0]*a+s[0]*c,r[1]+n[1]*a+s[1]*c];return $(`next-bay-glass-${e}`,"outside","out",[o(.2,0),o(.84,0),o(.84,.006),o(.2,.006)].map(ve),.74,1.94,"photo",{colour:"#39434a"})}),$("next-bay-glass","outside","out",[[3.86,7.6],[4.46,7.6],[4.46,7.606],[3.86,7.606]].map(ve),.74,1.94,"photo",{colour:"#39434a"}),...[[-.234,6.9,4.45],[-.234,6.9,2.15],[-.234,.5,4.5],[-.234,1.55,4.62]].map(([r,t,e],n)=>$(`air-brick-${n}`,"outside",n===1?"ground":"first",Q(r,t,-ot,t+.22),e,e+.2,"photo",{colour:"#b9b4a8"})));var ne=4.85,Yi=.72,Kn=.35,Mt=-ot-Kn,Vt=-ot-Kn,be=7.24+Kn,Pe=7.74,Xt=(Vt+be)/2,Jt=r=>ne+r*Yi,St=1.095,un=2.76,Rt=(r,t,e)=>[r,e,t],Kt=ut+.2,_e=Mt+(Xt-Vt),ie=Jt(Xt-Vt),Ie=be-(St-Mt),Vi=[{points:[Rt(Mt,Vt,ne),Rt(Kt,Vt,ne),Rt(Kt,Xt,ie),Rt(_e,Xt,ie)],edge:[0],own:!0},{points:[Rt(Mt,Vt,ne),Rt(_e,Xt,ie),Rt(St,Ie,Jt(St-Mt)),Rt(St,Pe,Jt(St-Mt)),Rt(Mt,Pe,ne)],edge:[3,4],own:!0},{points:[Rt(St,Ie,Jt(St-Mt)),Rt(un,be,ne),Rt(un,Pe,ne),Rt(St,Pe,Jt(St-Mt))],edge:[1,2],own:!0},{points:[Rt(_e,Xt,ie),Rt(Kt,Xt,ie),Rt(Kt,be,ne),Rt(un,be,ne),Rt(St,Ie,Jt(St-Mt))],edge:[2],own:!0}],Hi=[Rt(-ot,7.64,4.95),Rt(2.41,7.64,4.95),Rt(St,7.64,4.95+1.315*Yi)],Gi=r=>[2*Kt-r[0],r[1],r[2]],Sn=Fi.cameras,ee=(r,t)=>({id:r,name:t,at:Sn[r].at,yaw:Sn[r].yaw,pitch:Sn[r].pitch,fov:2*Math.atan(603/Sn[r].f)*180/Math.PI}),Wi=[[3.2318,7.24],[3.76,7.6],[4.56,7.6],[5.0882,7.24]],Zn=[[4.9,-11],[7.8,-12.7],[17,-13.6],[26,-13.9],[33.5,-14.3],[42,-14.4],[51,-15.2],[50.9,-22.5],[51.6,-28],[48.6,-40.7],[42.6,-56.4],[31.3,-50.2],[20.5,-44.2],[11,-37.4],[2.5,-31.8],[-1,-24.8],[-1.9,-19.2],[-1.7,-14],[-.35,-11]];he.push(...Xe("field-hedge-right",[[4.95,-11.25],[7.8,-13.05],[17,-13.95]],.7,1.35,"photo",{finish:"hedge"}),...Xe("field-hedge-left",[[-.5,-11.1],[-2,-14],[-2.25,-19.3]],.6,1.5,"photo",{finish:"hedge"}));var Or={houses:[[23.4,3,13.7,8.2,0],[43.2,3.7,13.7,9,-3],[61,-.5,14,13,-143],[71.2,-15.8,13.5,9,-99],[70.1,-34.3,14,9,-49],[61.7,-52.3,14.5,9,-74],[59.4,-70.7,15,9,-91],[33.1,-78.5,14,11,-118],[18.3,-63.7,16,9,-141],[.9,-54.4,17,8.5,-154],[-16.1,-40.3,16,9,-119],[-21.7,-21.9,17,8,-81]].map(([r,t,e,n,i])=>({at:[r,t],size:[e,n],yaw:i})),hedges:Zn.slice(2,16).map((r,t)=>({from:r,to:Zn[t+3],high:[1.5,1.9,1.4,1.7][t%4]})),trees:[[14,-31.5,3.4,7],[16.5,-40.5,2.2,4.6],[30,-52.5,2.6,5],[43.5,-59,3,6.5],[51.5,-45,2.8,5.5],[53.5,-33,2.4,5],[54,-18.5,2,4],[38,-12.4,1.8,3.6],[27.5,-12,2.4,4.4],[19,-11,2.7,5.2],[-5.5,-27,2.8,5.6],[4.5,-36.5,2,4]].map(([r,t,e,n])=>({at:[r,t],r:e,high:n})),edge:Zn},ln="#33322f",Br="#8d6353",ge=2*Kt,Zi=[...[[[Mt-.05,4.8,Vt],[Mt-.05,4.8,Pe-.1]],[[Mt,4.8,Vt-.05],[ge-Mt,4.8,Vt-.05]],[[un,4.8,be+.05],[ge-un,4.8,be+.05]]].map(([r,t])=>({from:r,to:t,size:[.11,.08],colour:ln,layer:"roof"})),{from:[-.29,mt,2.44],to:[-.29,4.75,2.44],size:[.1,.1],colour:ln,layer:"out"},{from:[-.29,5,2.44],to:[-.29,5.75,2.44],size:[.09,.09],colour:ln,layer:"roof"},{from:[.3,mt,-.28],to:[.3,4.75,-.28],size:[.07,.07],colour:ln,layer:"out"},{from:[6.2,mt,7.29],to:[6.2,4.75,7.29],size:[.07,.07],colour:ln,layer:"out"},...[[[_e,ie,Xt],[ge-_e,ie,Xt]],[[Mt,ne,Vt],[_e,ie,Xt]],[[St,Jt(St-Mt),Ie],[_e,ie,Xt]],[[ge-Mt,ne,Vt],[ge-_e,ie,Xt]],[[ge-St,Jt(St-Mt),Ie],[ge-_e,ie,Xt]],[[St,Jt(St-Mt),Pe],[St,Jt(St-Mt),Ie]],[[ge-St,Jt(St-Mt),Pe],[ge-St,Jt(St-Mt),Ie]]].map(([r,t])=>({from:r,to:t,size:[.17,.07],colour:Br,layer:"roof"})),...Array.from({length:18},(r,t)=>({from:[Mt+.02,4.72,Vt+.35+t*.44],to:[-ot,4.92,Vt+.35+t*.44],size:[.05,.1],colour:"#6b645a",layer:"roof"})),...Array.from({length:14},(r,t)=>({from:[Mt+.45+t*.44,4.72,Vt+.02],to:[Mt+.45+t*.44,4.92,-ot],size:[.05,.1],colour:"#6b645a",layer:"roof"})),...Array.from({length:8},(r,t)=>({from:[2.95+t*.44,4.72,be-.02],to:[2.95+t*.44,4.92,7.24],size:[.05,.1],colour:"#6b645a",layer:"roof"}))],$i=[["porch",1.66,6.92,!1,.45],["hall",1.5,4.5,!1,.85],["kitchen",1.15,1.4,!1,1],["dining",3.95,1.87,!1,1.1],["living",3.95,5.45,!1,1.1],["landing",1.75,3.1,!0,.8],["bathroom",1,.95,!0,.7],["toilet",.66,2.02,!0,.4],["bedroom-1",3.85,1.87,!0,1],["bedroom-2",3.95,5.4,!0,1],["bedroom-3",1.1,6.05,!0,.8]],$n=[1.18,.74,.37],Lt=[-6.7,15.75],zr=$i.map(([r,t,e,n],i)=>({id:`light-${r}`,kind:r==="living"||r==="dining"?"chandelier":"pendant",layer:n?"first":"ground",at:[t,e],y:n?En:$t,yaw:0,sure:r==="living"||r==="dining"?"photo":"guess",note:i?void 0:"Plain shades, except in the living and dining rooms. What were they really?"})),kr=[...$i.map(([r,t,e,n,i])=>({id:r,at:[t,(n?En:$t)-.36,e],size:.12,light:[$n[0]*i,$n[1]*i,$n[2]*i]})),{id:"sofa-lamp",at:[2.43,1.5,6.89],size:.05,light:[.34,.2,.09]},{id:"mantel-lamp",at:[5.46,1.2,5.99],size:.05,light:[.26,.15,.065]},{id:"fire",at:[5.24,.3,1.895],size:.1,light:[.42,.13,.03],facing:[-1,0,0],always:!0},{id:"monitor",at:[5.52,1.03,.505],size:.1,light:[.045,.085,.08],facing:[-1,0,0],always:!0,era:"2000"},{id:"street",at:[Lt[0]+.55,4.62,Lt[1]-.55],size:.15,light:[11,5.2,1]}];Zi.push({from:[Lt[0],mt,Lt[1]],to:[Lt[0],4.7,Lt[1]],size:[.11,.11],colour:"#6d716f",layer:"out"},{from:[Lt[0],4.7,Lt[1]],to:[Lt[0]+.4,4.86,Lt[1]-.4],size:[.07,.07],colour:"#6d716f",layer:"out"});he.push($("street-lamp","outside","out",[[Lt[0]+.3,Lt[1]-.45],[Lt[0]+.45,Lt[1]-.3],[Lt[0]+.85,Lt[1]-.7],[Lt[0]+.7,Lt[1]-.85]],4.74,4.88,"guess",{colour:"#8a8d88",lit:["#ff9a3a",.95],soft:!0,note:"There is one near the drive in an old street picture. Exactly where?"}));for(let r of he)/^next-(bay-glass|bed-3-glass)/.test(r.id)&&(r.lit=["#f0b264",.62]);var Vr={id:"bull-royd-avenue",name:"Bull Royd Avenue",place:{latitude:53.8,longitude:-1.8,facing:108.8},levels:[{id:"ground",name:"Downstairs",floor:vt,ceiling:$t},{id:"first",name:"Upstairs",floor:et,ceiling:En}],rooms:Ir,openings:Dr,blocks:he,stairs:{tread:{finish:"pine",in:{1996:{finish:"pile"}}},wood:{finish:"pine",in:{1996:{}}},paint:Jn,risers:15,going:lt.going,start:lt.start,x:[0,lt.x],straight:9,back:lt.back,winders:3,top:2,soffitFrom:2.86,sure:"photo",note:"15 rises of 18.5 cm: nine straight, three round the corner, two more, then the landing."},lamps:kr,things:[...zr,{id:"television",kind:"tv-1990s",layer:"ground",era:"2000",at:[5.445,6.49],y:.4,yaw:-122,size:[1.27,0],sure:"photo"},{id:"old-television",kind:"tv-1980s",layer:"ground",era:"1996",at:[5.445,6.49],y:.4,yaw:-122,size:[1,0],sure:"photo"},{id:"fire",kind:"gas-fire",layer:"ground",at:[5.51,1.895],y:.045,yaw:-90,sure:"photo"},{id:"sofa",kind:"settee",layer:"ground",at:[2.77,5.4],y:0,yaw:90,count:3,sure:"photo",solid:[1.06,.41,.43,.62]},{id:"armchair",kind:"settee",layer:"ground",at:[4.17,6.64],y:0,yaw:143,count:1,colour:"#8fa6a3",sure:"photo",solid:[.49,.41,.43,.62]},{id:"mirror",kind:"mirror",layer:"ground",at:[5.56,5.44],y:.99,yaw:-90,size:[1.12,.9],finish:"chestnut",sure:"photo"},{id:"speaker",kind:"speaker",layer:"ground",at:[5.74,4.02],y:.4,yaw:-92,count:0,sure:"photo"},{id:"hi-fi",kind:"hi-fi",layer:"ground",at:[5.72,4.365],y:.4,yaw:-90,sure:"photo"},{id:"cd-tower",kind:"cd-tower",layer:"ground",at:[5.63,4.67],y:.4,yaw:-90,sure:"photo"},{id:"videos",kind:"videos",layer:"ground",at:[5.5,4.365],y:.052,yaw:-90,sure:"photo"},{id:"mantel-lamp",kind:"lamp",layer:"ground",at:[5.46,5.99],y:.915,yaw:0,size:[.95,0],sure:"photo"},{id:"fireplace-plant",kind:"spider-plant",layer:"ground",at:[5.3,5.5],y:.045,yaw:0,sure:"photo"},{id:"clock",kind:"clock",layer:"ground",at:[5.64,wt],y:1.86,yaw:180,sure:"photo"},{id:"shelf-by-tv",kind:"corner-shelf",layer:"ground",at:[ut,wt],y:1.24,yaw:180,size:[.34,0],sure:"photo"},{id:"shelf-plant",kind:"pot-plant",layer:"ground",at:[5.95,6.9],y:1.262,yaw:0,sure:"photo"},{id:"shelf-by-sofa",kind:"corner-shelf",layer:"ground",at:[Dt,wt],y:1.16,yaw:90,size:[.38,0],sure:"photo"},{id:"sofa-lamp",kind:"lamp",layer:"ground",at:[2.43,6.89],y:1.182,yaw:0,size:[1.05,0],colour:"#e3d2b0",sure:"photo"},{id:"shelf-by-arch",kind:"corner-shelf",layer:"ground",at:[ut,3.87],y:1.12,yaw:-90,size:[.3,0],sure:"photo"},{id:"umbrella-plant",kind:"umbrella-plant",layer:"ground",at:[2.72,6.76],y:0,yaw:0,size:[0,1.3],sure:"photo"},{id:"bay-pole",kind:"curtain-pole",layer:"ground",at:[4.16,wt],y:2.2,yaw:180,size:[2.3,.44],sure:"photo"},{id:"bay-curtain-left",kind:"curtain",layer:"ground",at:[3.21,6.955],y:2.175,yaw:180,size:[.4,1.76],draw:-1,sure:"photo",moves:{name:"bay-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.76],tuck:[-1.09,.33,.35,.05]},night:!0,seconds:2.4}},{id:"bay-curtain-right",kind:"curtain",layer:"ground",at:[5.11,6.955],y:2.175,yaw:180,size:[.4,1.76],draw:1,sure:"photo",moves:{name:"bay-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.76],tuck:[.81,.33,.35,.05]},night:!0,seconds:2.4}},{id:"hanging-plant-left",kind:"hanging-plant",layer:"ground",at:[2.98,6.9],y:$t,yaw:0,size:[0,.95],sure:"photo"},{id:"hanging-plant-right",kind:"hanging-plant",layer:"ground",at:[5.36,6.9],y:$t,yaw:0,size:[0,.95],sure:"photo"},{id:"sofa-radiator",kind:"radiator",layer:"ground",at:[Dt,5.4],y:0,yaw:90,size:[1.3,.5],sure:"photo"},{id:"bay-radiator",kind:"radiator",layer:"ground",at:[4.16,7.44],y:0,yaw:180,size:[.58,.44],sure:"photo"},{id:"panel",kind:"framed",layer:"ground",at:[5.61,1.875],y:1.08,yaw:-90,era:"2000",size:[1.42,1.16],colour:"#eadfc6",finish:"lace",sure:"photo"},{id:"panel-navy",kind:"framed",layer:"ground",at:[5.61,1.875],y:1.08,yaw:-90,era:"1996",size:[1.42,1.16],colour:"#eadfc6",finish:"bouquets",sure:"photo"},{id:"back-sofa",kind:"settee",layer:"ground",at:[4.12,2.76],y:0,yaw:0,count:2,colour:"#2f7455",sure:"photo",solid:[.775,.41,.43,.62]},{id:"table",kind:"trestle-table",layer:"ground",at:[3.13,1],y:0,yaw:0,size:[.78,1.34],sure:"photo",solid:[.39,.67,.67,.75]},...[[2.62,.68,91],[2.61,1.3,88],[3.65,.69,-88],[3.66,1.31,-93]].map(([r,t,e],n)=>({id:`dining-chair-${n+1}`,kind:"spindle-chair",layer:"ground",at:[r,t],y:0,yaw:e,sure:"photo",solid:[.21,.2,.2,.45]})),{id:"cabinet-front",kind:"cabinet-front",layer:"ground",at:[5.67,3.38],y:0,yaw:-90,size:[.7,.78],sure:"photo"},{id:"bookshelves",kind:"bookshelf",layer:"ground",at:[ut,3.385],y:1.02,yaw:-90,size:[.7,1.38],count:5,sure:"photo"},{id:"vase",kind:"vase-of-lilies",layer:"ground",at:[5.5,1.5],y:.91,yaw:0,sure:"photo"},{id:"candlestick",kind:"candlestick",layer:"ground",at:[5.49,2.5],y:.91,yaw:0,sure:"photo"},{id:"dining-pole",kind:"curtain-pole",layer:"ground",at:[4.15,0],y:2.24,yaw:0,size:[2.3,.44],sure:"photo"},{id:"dining-curtain-left",kind:"curtain",layer:"ground",at:[3.2,.075],y:2.215,yaw:0,size:[.4,1.9],draw:1,tuck:[0,4,-.1,.85],sure:"photo",moves:{name:"dining-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.9],tuck:[.4,4,-.1,.85]},night:!0,seconds:2.4}},{id:"dining-curtain-right",kind:"curtain",layer:"ground",at:[5.1,.075],y:2.215,yaw:0,size:[.4,1.9],draw:-1,tuck:[0,4,-.1,.85],sure:"photo",moves:{name:"dining-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.9],tuck:[-.4,4,-.1,.85]},night:!0,seconds:2.4}},{id:"dining-radiator",kind:"radiator",layer:"ground",at:[4.15,0],y:0,yaw:0,size:[1.3,.42],sure:"guess"},{id:"computer-desk",kind:"computer-desk",layer:"ground",era:"2000",at:[ut,.505],y:0,yaw:-90,sure:"photo",solid:[.47,0,.56,1.25]},{id:"keyboard-shelf",kind:"keyboard-shelf",layer:"ground",era:"2000",at:[ut,.505],y:0,yaw:-90,sure:"photo",moves:{name:"keyboard",to:{at:[ut-.3,.505]},seconds:.7}},{id:"desk-chair",kind:"desk-chair",layer:"ground",era:"2000",at:[5.02,.62],y:0,yaw:74,sure:"guess",note:"A simple desk chair. What colour was it?",solid:[.2,.2,.2,.5]},{id:"hall-picture",kind:"framed",layer:"ground",at:[yt,4.72],y:1.17,yaw:-90,size:[.82,.62],colour:"#4a3322",finish:"moor",sure:"photo"},{id:"coats-left",kind:"coat-hooks",layer:"ground",at:[0,6.95],y:1.62,yaw:90,size:[.9,0],count:0,sure:"photo"},{id:"coats-right",kind:"coat-hooks",layer:"ground",at:[1.06,6.95],y:1.62,yaw:-90,size:[.9,0],count:1,sure:"photo"},{id:"double-bed",kind:"double-bed",layer:"first",at:[Dt+.02,.93],y:et,yaw:90,sure:"photo",solid:[.73,0,2.03,.6]},{id:"wardrobe-doors",kind:"wardrobe-fronts",layer:"first",at:[5.46,1.875],y:et,yaw:-90,size:[3.75,2.3],count:3,sure:"guess",note:"Three fitted wardrobes, white with panelled doors. What were they really like?"},...Bi("fence-bottom",[[1.63,-10.8],[4.8,-10.8]],.95),...Bi("fence-side",[[6.3,-.24],[5.75,-2],[5.35,-5],[4.95,-8],[4.8,-10.8]],.95,{era:"1996"}),{id:"garden-gate",kind:"picket-gate",layer:"out",at:[.68,-10.8],y:mt,yaw:0,size:[.87,.95],sure:"photo",solid:[.435,0,0,.95],moves:{name:"garden-gate",use:["Open the gate","Close the gate"],to:{yaw:-86},seconds:.9}},{id:"side-gate",kind:"picket-gate",layer:"out",at:[-.33,7.57],y:mt,yaw:180,size:[1.22,1.25],sure:"photo",note:"The gate between the garage and the house. The same dark wood is a guess.",solid:[.61,0,0,1.25],moves:{name:"side-gate",use:["Open the side gate","Close the side gate"],to:{yaw:94},seconds:.9}},...[[2,.85,.75],[2.62,.7,.95],[3.2,.9,.8],[3.88,.95,1],[4.45,.6,.7]].map(([r,t,e],n)=>({id:`bush-${n+1}`,kind:"bush",layer:"out",at:[r,-10.3+n%2*.08],y:mt,yaw:n*70,size:[t,e],sure:"photo",solid:[t*.36,t*.32,t*.32,e]})),...[["1996","#efece4"],["2000",xe.lime]].map(([r,t])=>({id:`alcove-wardrobe-${r}`,kind:"wardrobe-fronts",layer:"first",era:r,at:[5.575,4.335],y:et,yaw:-90,size:[.93,2.55],count:1,colour:t,sure:"photo",solid:[.465,.48,.02,2.3]})),{id:"bed-by-wardrobe",kind:"single-bed",layer:"first",era:"1996",at:[5.51,4.335],y:et,yaw:-90,size:[.88,1.9],finish:"quilt",sure:"photo",solid:[.44,0,1.9,.6]},{id:"bed-by-window",kind:"single-bed",layer:"first",era:"1996",at:[6.04,6.52],y:et,yaw:-90,size:[.84,1.9],finish:"quilt",sure:"photo",solid:[.42,0,1.9,.6]},{id:"bunk-beds",kind:"bunk-bed",layer:"first",era:"2000",at:[Dt+.005,5.965],y:et,yaw:90,size:[1.98,.92],colour:"#f1f0ec",sure:"photo",note:"Black metal, against the wall with the door. Plain white covers.",solid:[.99,0,.98,1.7]},{id:"bedroom-2-rail",kind:"curtain-rail",layer:"first",at:[4.24,wt],y:et+2.05,yaw:180,size:[2,.1],sure:"photo"},...[[3.45,-1],[5.03,1]].map(([r,t],e)=>({id:`bedroom-2-curtain-${e?"right":"left"}`,kind:"curtain",layer:"first",at:[r,wt-.105],y:et+2.035,yaw:180,size:[.36,1.42],draw:t,colour:xe.curtain,sure:"photo",moves:{name:"bedroom-2-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1,1.42]},night:!0,seconds:2.2}})),...[["1996",void 0],["2000",xe.lime]].map(([r,t])=>({id:`bedroom-2-radiator-${r}`,kind:"radiator",layer:"first",era:r,at:[4.18,wt],y:et,yaw:180,size:[1.4,.46],colour:t,sure:"photo"})),{id:"letters-a",kind:"letters",layer:"first",at:[3.98,3.87],y:et+1.97,yaw:0,size:[.225,.281],text:"ABCDEFGHIJKLM",finish:"alphabet",sure:"photo",note:"Drawn new. The real cards were like this, but not these."},{id:"letters-n",kind:"letters",layer:"first",at:[5.56,5.44],y:et+1.97,yaw:-90,size:[.18,.225],text:"NOPQRST",finish:"alphabet",sure:"photo"},{id:"letters-u",kind:"letters",layer:"first",at:[5.64,wt],y:et+1.97,yaw:180,size:[.138,.1725],text:"UVWXYZ",finish:"alphabet",sure:"photo"},{id:"bedroom-3-bed",kind:"pine-bed",layer:"first",at:[.5,4.815],y:et,yaw:0,size:[.96,1.98],sure:"photo",solid:[.48,0,1.98,.6]},{id:"bedroom-3-wardrobe",kind:"pine-wardrobe",layer:"first",at:[yt-.005,6.93],y:et,yaw:-90,size:[.9,1.84],sure:"photo",solid:[.46,0,.57,1.84]},{id:"bedroom-3-chest",kind:"chest-of-drawers",layer:"first",at:[yt-.02,6.03],y:et,yaw:-90,size:[.84,.76],count:3,sure:"photo",solid:[.44,0,.45,.76]}],finishes:{dash:{file:"pebbledash.webp",size:[1.2,1.2],average:"#9a9084"},alphabet:{file:"alphabet.webp",size:[1,1],average:"#ddd1c3",fit:!0},quilt:{file:"quilt.webp",size:[1,1],average:"#b1a6a1",fit:!0},concrete:{file:"concrete.webp",size:[2.3,2.3],average:"#908d83"},walling:{file:"walling.webp",size:[1.32,.88],average:"#8b7e6a"},dressing:{file:"dressing.webp",size:[.9,.9],average:"#9e937a"},flag:{file:"drive.webp",size:[1.1,1.1],average:"#868179"},tiles:{file:"rooftiles.webp",size:[1.8,1.5],average:"#7a6965"},drive:{file:"drive.webp",size:[1.5,1.5],average:"#868179"},tarmac:{file:"tarmac.webp",size:[1.5,1.5],average:"#545455"},darkwood:{file:"darkwood.webp",size:[.5,.9],average:"#674b39"},gravel:{file:"gravel.webp",size:[.75,.75],average:"#847b6c"},patio:{file:"patio.webp",size:[.9,.9],average:"#9d9587"},lawn:{file:"lawn.webp",size:[1.6,1.6],average:"#5b6932"},hedge:{file:"hedge.webp",size:[1.1,1.1],average:"#4a5828"},fence:{file:"fence.webp",size:[.9,.9],average:"#8b7e70"},ribbed:{file:"ribbed.webp",size:[.72,.72],average:"#d7d9d9"},pine:{file:"pine.webp",size:[.62,.95],average:"#ba8846"},etched:{file:"glass-etched.webp",size:[1,1],average:"#e0e6e4",fit:!0,glass:!0},vine:{file:"glass-vine.webp",size:[1,1],average:"#c8d0c4",fit:!0,glass:!0},vineLow:{file:"glass-vine-low.webp",size:[1,1],average:"#c8d0c4",fit:!0,glass:!0},rippled:{file:"glass-rippled.webp",size:[1,1],average:"#e0e6e6",fit:!0,glass:!0},ditsy:{file:"ditsy.webp",size:[.26,.26],average:"#f2ede7"},pile:{file:"pile.webp",size:[.6,.6],average:"#d8cab3"},crazy:{file:"crazypaving.webp",size:[1.25,1.25],average:"#7f6e61"},chestnut:{file:"chestnut.webp",size:[.4,.4],average:"#4b2a1b"},buffstone:{file:"buffstone.webp",size:[1.32,.88],average:"#b29669"},buffslab:{file:"buffslab.webp",size:[.7,.7],average:"#b79d73"},sprigs:{file:"sprigs.webp",size:[.8,.8],average:"#292f3b"},teal:{file:"teal.webp",size:[.52,.52],average:"#708f93"},moor:{file:"moor.webp",size:[1,1],average:"#8a8574",fit:!0},lilies:{file:"lilies.webp",size:[.52,.52],average:"#3c3f4b"},bouquets:{file:"bouquets.webp",size:[.52,.52],average:"#5e5d5e"},stained:{file:"stained.webp",size:[.42,.62],average:"#99602f"},teak:{file:"teak.webp",size:[.3,.42],average:"#8c5730"},beech:{file:"beech.webp",size:[.5,.7],average:"#be8356"},desktop:{file:"desktop.webp",size:[1,1],average:"#6d8d86",fit:!0,glow:.75},lace:{file:"lace.webp",size:[.52,.52],average:"#7c989a"},velvet:{file:"velvet.webp",size:[.9,.9],average:"#8f938a"},tapestry:{file:"tapestry.webp",size:[.48,.48],average:"#615c4f"},ruched:{file:"ruched.webp",size:[.6,.6],average:"#969a90"},fringe:{file:"fringe.webp",size:[.5,.5],average:"#b9b19a"},throw:{file:"throw.webp",size:[.9,.9],average:"#1d2232"},books:{file:"books.webp",size:[1,1],average:"#54443c",fit:!0},cds:{file:"cds.webp",size:[1,1],average:"#584e4a",fit:!0},videos:{file:"videos.webp",size:[1,1],average:"#604f41",fit:!0},crt:{file:"crt.webp",size:[1,1],average:"#2c2e2b",fit:!0}},music:{near:["living","bay","dining"],discs:[{id:"music-to-watch-girls-by",name:"Music to Watch Girls By",by:"Various artists",uri:"spotify:album:02F3n1WpxDOwGNX6fLP6to",colour:"linear-gradient(135deg, #f0a43a, #d9582e)"},{id:"spice",name:"Spice",by:"Spice Girls",uri:"spotify:album:3x2jF7blR6bFHtk4MccsyJ",colour:"linear-gradient(135deg, #e9eaee, #9ea2ab)"},{id:"now-34",name:"Now 34",by:"Various artists",uri:"spotify:playlist:717FesP9De3TtttcxyB0qS",colour:"linear-gradient(135deg, #4a7fe0, #7a3cc0)"}]},pets:[{id:"kelly",name:"Kelly",coat:{dark:"#17161a",light:"#ece7dd"},sure:"guess",note:"Black and white is right. Her markings, size, ears and coat are a guess: a medium collie sort of dog.",beds:[[4.2,vt,5.35],[4.35,vt,1.98],[1.45,vt,5.2],[1.72,et,3.5],[3.7,et,5.4],[4.75,et,2.7],[1.2,vt,1.7]]}],eras:[{id:"1996",name:"1996"},{id:"2000",name:"2000"}],heights:[{id:"1996",year:"1996",label:"4\u20327\u2033",metres:1.397,era:"1996"},{id:"2000",year:"2000",label:"5\u20325\u2033",metres:1.651,era:"2000"},{id:"today",year:"Today",label:"6\u20322\u2033",metres:1.88,era:"2000"}],overlaps:[{room:"kitchen",x:[.88,1],y:[2.2,2.6],z:[2.5,2.76]}],shell:[{level:"ground",y0:mt,y1:-.04,finish:"walling",run:[[5.0882,7.24],[Kt,7.24],[Kt,-ot],[-ot,-ot],[-ot,7.64],[2.41,7.64],[2.41,7.24],[3.2318,7.24]]},{level:"ground",y0:-.04,y1:2.68,finish:"dash",run:[[5.0882,7.24],[Kt,7.24],[Kt,-ot],[-ot,-ot],[-ot,7.64],[2.41,7.64],[2.41,7.24],[3.2318,7.24]]},{level:"ground",y0:mt,y1:.62,finish:"walling",run:Wi},{level:"ground",y0:.62,y1:2.3,tone:"trim",run:Wi},{level:"ground",y0:2.3,y1:2.68,finish:"dash",run:[[3.2318,7.24],[5.0882,7.24]]},{level:"first",y0:2.68,y1:4.95,finish:"dash",run:[...hn].reverse().concat([hn[hn.length-1]])}],footprint:{ground:[[-ot,-ot],[Kt,-ot],[Kt,7.24],[5.0882,7.24],[4.56,7.6],[3.76,7.6],[3.2318,7.24],[2.41,7.24],[2.41,7.64],[-ot,7.64]],first:hn},pipes:Zi,roof:{thickness:.15,finish:"tiles",gableFinish:"dash",edgeColour:"#3f3a37",planes:[...Vi,...Vi.map(r=>({...r,points:r.points.map(Gi),own:!1}))],gables:[Hi,Hi.map(Gi)]},ground:{y:mt,patches:[{outline:Q(-60,-60,70,80),tone:"grass",lift:0,finish:"lawn"},{outline:[[-4.5,8],[-1.45,8],[-1.45,12.6],[-.9,13.3],[-5.4,13.3]],tone:"paving",lift:.012,finish:"drive"},{outline:[[-1.65,-1.2],[-ot,-1.2],[-ot,7.64],[.8,7.64],[.8,8.35],[-1.45,8.35],[-1.65,8.35]],tone:"paving",lift:.016,finish:"concrete"},{outline:zi([-3.4,0]),tone:"paving",lift:.012,finish:"concrete",era:"1996"},{outline:[[-4,2.95],[-1.65,2.95],[-1.65,-1.2],[-1.771,-1.2],[-2.28,0],[-3.28,0]],tone:"paving",lift:.013,finish:"concrete",era:"1996"},{outline:zi([-2.212,-2.8]),tone:"paving",lift:.012,finish:"gravel",era:"2000"},{outline:[[-1.65,8],[-ot,8],[-ot,-ot],[6.28,-ot],[5.64,-2.8],[-2.09,-2.8],[-3.28,0],[-4,2.95],[-1.65,2.95]],tone:"paving",lift:.024,finish:"patio",era:"2000"},{outline:Q(-60,13.3,70,15.1),tone:"road",lift:.01,finish:"tarmac"},{outline:Q(-5.6,15.1,-.7,16.4),tone:"road",lift:.01,finish:"tarmac"},{outline:Q(-60,16.4,70,22.4),tone:"road",lift:.008,finish:"tarmac"}]},far:Or,start:{at:[-1.7,14.3],yaw:-17},views:[ee("front","Front of house"),ee("hall","Hall"),ee("kitchen","Kitchen"),ee("dining","Living room, back"),ee("through","Back to front"),ee("living","Living room, front"),ee("landing","Landing"),ee("bed1","Bedroom 1"),ee("bed2","Bedroom 2"),ee("bed3","Bedroom 3"),ee("back","Back garden")]};var Rs="169";var Ji=0,Ki=1,Qi=2,ji=3,ts=4,es=5,ns=6,is=7;var Cs=300;var ss=1e3,Tn=1001,rs=1002;var Hr=1006;var Gr=1008;var Wr=1009;var Xr=1023;var Un=2300,oi=2301,Qn=2302,os=2400,as=2401,cs=2402;var Ps="",we="srgb",Si="srgb-linear",qr="display-p3",Is="display-p3-linear",ai="linear",ls="srgb",hs="rec709",us="p3";var An=2e3,ds=2001,Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,Gl=180/Math.PI;function wi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[r&255]+Ft[r>>8&255]+Ft[r>>16&255]+Ft[r>>24&255]+"-"+Ft[t&255]+Ft[t>>8&255]+"-"+Ft[t>>16&15|64]+Ft[t>>24&255]+"-"+Ft[e&63|128]+Ft[e>>8&255]+"-"+Ft[e>>16&255]+Ft[e>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Gt(r,t,e){return Math.max(t,Math.min(e,r))}function Yr(r,t){return(r%t+t)%t}function jn(r,t,e){return(1-e)*r+e*t}var Qt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],m=n[8],y=i[0],x=i[3],M=i[6],R=i[1],b=i[4],_=i[7],w=i[2],u=i[5],g=i[8];return s[0]=o*y+a*R+c*w,s[3]=o*x+a*b+c*u,s[6]=o*M+a*_+c*g,s[1]=l*y+h*R+d*w,s[4]=l*x+h*b+d*u,s[7]=l*M+h*_+d*g,s[2]=f*y+p*R+m*w,s[5]=f*x+p*b+m*u,s[8]=f*M+p*_+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*s,p=l*s-o*c,m=e*d+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(h*e-i*c)*y,t[5]=(i*s-a*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ti.makeScale(t,e)),this}rotate(t){return this.premultiply(ti.makeRotation(-t)),this}translate(t,e){return this.premultiply(ti.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ti=new dt;function fs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var ps=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ms=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),dn={[Si]:{transfer:ai,primaries:hs,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[we]:{transfer:ls,primaries:hs,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Is]:{transfer:ai,primaries:us,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(ms),fromReference:r=>r.applyMatrix3(ps)},[qr]:{transfer:ls,primaries:us,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(ms),fromReference:r=>r.applyMatrix3(ps).convertLinearToSRGB()}},Zr=new Set([Si,Is]),se={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Zr.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=dn[t].toReference,i=dn[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return dn[r].primaries},getTransfer:function(r){return r===Ps?ai:dn[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(dn[t].luminanceCoefficients)}};function Qe(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ei(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var qe,ci=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qe===void 0&&(qe=fs("canvas")),qe.width=t.width,qe.height=t.height;let n=qe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qe(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qe(e[n]/255)*255):e[n]=Qe(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$r=0,li=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$r++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ni(i[o].image)):s.push(ni(i[o]))}else s=ni(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ni(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ci.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jr=0,pn=class r extends Nn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Tn,i=Tn,s=Hr,o=Gr,a=Xr,c=Wr,l=r.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jr++}),this.uuid=wi(),this.name="",this.source=new li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case rs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case rs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Cs;pn.DEFAULT_ANISOTROPY=1;var Te=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=y;return}if(d!==y||c!==f||l!==p||h!==m){let x=1-a,M=c*f+l*p+h*m+d*y,R=M>=0?1:-1,b=1-M*M;if(b>Number.EPSILON){let w=Math.sqrt(b),u=Math.atan2(w,M*R);x=Math.sin(x*u)/w,a=Math.sin(a*u)/w}let _=a*R;if(c=c*x+f*_,l=l*x+p*_,h=h*x+m*_,d=d*x+y*_,x===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+h*d+c*p-l*f,t[e+1]=c*m+h*f+l*d-a*p,t[e+2]=l*m+h*p+a*f-c*d,t[e+3]=h*m-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),f=c(n/2),p=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*d+l*p*m,this._y=l*p*d-f*h*m,this._z=l*h*m+f*p*d,this._w=l*h*d-f*p*m;break;case"YXZ":this._x=f*h*d+l*p*m,this._y=l*p*d-f*h*m,this._z=l*h*m-f*p*d,this._w=l*h*d+f*p*m;break;case"ZXY":this._x=f*h*d-l*p*m,this._y=l*p*d+f*h*m,this._z=l*h*m+f*p*d,this._w=l*h*d-f*p*m;break;case"ZYX":this._x=f*h*d-l*p*m,this._y=l*p*d+f*h*m,this._z=l*h*m-f*p*d,this._w=l*h*d+f*p*m;break;case"YZX":this._x=f*h*d+l*p*m,this._y=l*p*d+f*h*m,this._z=l*h*m-f*p*d,this._w=l*h*d-f*p*m;break;case"XZY":this._x=f*h*d-l*p*m,this._y=l*p*d-f*h*m,this._z=l*h*m+f*p*d,this._w=l*h*d+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gt=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ii.copy(this).projectOnVector(t),this.sub(ii)}reflect(t){return this.sub(ii.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ii=new gt,gs=new Te;var Ee=class r{constructor(t,e,n,i,s,o,a,c,l,h,d,f,p,m,y,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,d,f,p,m,y,x)}set(t,e,n,i,s,o,a,c,l,h,d,f,p,m,y,x){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=s,M[5]=o,M[9]=a,M[13]=c,M[2]=l,M[6]=h,M[10]=d,M[14]=f,M[3]=p,M[7]=m,M[11]=y,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ye.setFromMatrixColumn(t,0).length(),s=1/Ye.setFromMatrixColumn(t,1).length(),o=1/Ye.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=o*h,p=o*d,m=a*h,y=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+m*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,m=l*h,y=l*d;e[0]=f+y*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,m=l*h,y=l*d;e[0]=f-y*a,e[4]=-o*d,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*d,m=a*h,y=a*d;e[0]=c*h,e[4]=m*l-p,e[8]=f*l+y,e[1]=c*d,e[5]=y*l+f,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-f*d,e[8]=m*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+m,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*c,p=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+y,e[5]=o*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kr,t,Qr)}lookAt(t,e,n){let i=this.elements;return qt.subVectors(t,e),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Me.crossVectors(n,qt),Me.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Me.crossVectors(n,qt)),Me.normalize(),Rn.crossVectors(qt,Me),i[0]=Me.x,i[4]=Rn.x,i[8]=qt.x,i[1]=Me.y,i[5]=Rn.y,i[9]=qt.y,i[2]=Me.z,i[6]=Rn.z,i[10]=qt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],m=n[2],y=n[6],x=n[10],M=n[14],R=n[3],b=n[7],_=n[11],w=n[15],u=i[0],g=i[4],v=i[8],S=i[12],T=i[1],N=i[5],E=i[9],L=i[13],U=i[2],I=i[6],A=i[10],D=i[14],C=i[3],B=i[7],F=i[11],z=i[15];return s[0]=o*u+a*T+c*U+l*C,s[4]=o*g+a*N+c*I+l*B,s[8]=o*v+a*E+c*A+l*F,s[12]=o*S+a*L+c*D+l*z,s[1]=h*u+d*T+f*U+p*C,s[5]=h*g+d*N+f*I+p*B,s[9]=h*v+d*E+f*A+p*F,s[13]=h*S+d*L+f*D+p*z,s[2]=m*u+y*T+x*U+M*C,s[6]=m*g+y*N+x*I+M*B,s[10]=m*v+y*E+x*A+M*F,s[14]=m*S+y*L+x*D+M*z,s[3]=R*u+b*T+_*U+w*C,s[7]=R*g+b*N+_*I+w*B,s[11]=R*v+b*E+_*A+w*F,s[15]=R*S+b*L+_*D+w*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],m=t[3],y=t[7],x=t[11],M=t[15];return m*(+s*c*d-i*l*d-s*a*f+n*l*f+i*a*p-n*c*p)+y*(+e*c*p-e*l*f+s*o*f-i*o*p+i*l*h-s*c*h)+x*(+e*l*d-e*a*p-s*o*d+n*o*p+s*a*h-n*l*h)+M*(-i*a*h-e*c*d+e*a*f+i*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],m=t[12],y=t[13],x=t[14],M=t[15],R=d*x*l-y*f*l+y*c*p-a*x*p-d*c*M+a*f*M,b=m*f*l-h*x*l-m*c*p+o*x*p+h*c*M-o*f*M,_=h*y*l-m*d*l+m*a*p-o*y*p-h*a*M+o*d*M,w=m*d*c-h*y*c-m*a*f+o*y*f+h*a*x-o*d*x,u=e*R+n*b+i*_+s*w;if(u===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/u;return t[0]=R*g,t[1]=(y*f*s-d*x*s-y*i*p+n*x*p+d*i*M-n*f*M)*g,t[2]=(a*x*s-y*c*s+y*i*l-n*x*l-a*i*M+n*c*M)*g,t[3]=(d*c*s-a*f*s-d*i*l+n*f*l+a*i*p-n*c*p)*g,t[4]=b*g,t[5]=(h*x*s-m*f*s+m*i*p-e*x*p-h*i*M+e*f*M)*g,t[6]=(m*c*s-o*x*s-m*i*l+e*x*l+o*i*M-e*c*M)*g,t[7]=(o*f*s-h*c*s+h*i*l-e*f*l-o*i*p+e*c*p)*g,t[8]=_*g,t[9]=(m*d*s-h*y*s-m*n*p+e*y*p+h*n*M-e*d*M)*g,t[10]=(o*y*s-m*a*s+m*n*l-e*y*l-o*n*M+e*a*M)*g,t[11]=(h*a*s-o*d*s-h*n*l+e*d*l+o*n*p-e*a*p)*g,t[12]=w*g,t[13]=(h*y*i-m*d*i+m*n*f-e*y*f-h*n*x+e*d*x)*g,t[14]=(m*a*i-o*y*i-m*n*c+e*y*c+o*n*x-e*a*x)*g,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*f+e*a*f)*g,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,f=s*l,p=s*h,m=s*d,y=o*h,x=o*d,M=a*d,R=c*l,b=c*h,_=c*d,w=n.x,u=n.y,g=n.z;return i[0]=(1-(y+M))*w,i[1]=(p+_)*w,i[2]=(m-b)*w,i[3]=0,i[4]=(p-_)*u,i[5]=(1-(f+M))*u,i[6]=(x+R)*u,i[7]=0,i[8]=(m+b)*g,i[9]=(x-R)*g,i[10]=(1-(f+y))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ye.set(i[0],i[1],i[2]).length(),o=Ye.set(i[4],i[5],i[6]).length(),a=Ye.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],re.copy(this);let l=1/s,h=1/o,d=1/a;return re.elements[0]*=l,re.elements[1]*=l,re.elements[2]*=l,re.elements[4]*=h,re.elements[5]*=h,re.elements[6]*=h,re.elements[8]*=d,re.elements[9]*=d,re.elements[10]*=d,e.setFromRotationMatrix(re),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=An){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(a===An)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ds)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=An){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-s),f=(e+t)*l,p=(n+i)*h,m,y;if(a===An)m=(o+s)*d,y=-2*d;else if(a===ds)m=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ye=new gt,re=new Ee,Kr=new gt(0,0,0),Qr=new gt(1,1,1),Me=new gt,Rn=new gt,qt=new gt,_s=new Ee,ys=new Te,Fn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _s.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_s,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ys.setFromEuler(this),this.setFromQuaternion(ys,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var hi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jr=0,xs=new gt,Ze=new Te,ye=new Ee,Cn=new gt,fn=new gt,to=new gt,eo=new Te,vs=new gt(1,0,0),bs=new gt(0,1,0),Ms=new gt(0,0,1),Ss={type:"added"},no={type:"removed"},$e={type:"childadded",child:null},si={type:"childremoved",child:null},mn=class r extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new gt,e=new Fn,n=new Te,i=new gt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new dt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ze.setFromAxisAngle(t,e),this.quaternion.multiply(Ze),this}rotateOnWorldAxis(t,e){return Ze.setFromAxisAngle(t,e),this.quaternion.premultiply(Ze),this}rotateX(t){return this.rotateOnAxis(vs,t)}rotateY(t){return this.rotateOnAxis(bs,t)}rotateZ(t){return this.rotateOnAxis(Ms,t)}translateOnAxis(t,e){return xs.copy(t).applyQuaternion(this.quaternion),this.position.add(xs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vs,t)}translateY(t){return this.translateOnAxis(bs,t)}translateZ(t){return this.translateOnAxis(Ms,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ye.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cn.copy(t):Cn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ye.lookAt(fn,Cn,this.up):ye.lookAt(Cn,fn,this.up),this.quaternion.setFromRotationMatrix(ye),i&&(ye.extractRotation(i.matrixWorld),Ze.setFromRotationMatrix(ye),this.quaternion.premultiply(Ze.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ss),$e.child=t,this.dispatchEvent($e),$e.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(no),si.child=t,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ye.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ye.multiply(t.parent.matrixWorld)),t.applyMatrix4(ye),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ss),$e.child=t,this.dispatchEvent($e),$e.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,t,to),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,eo,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};mn.DEFAULT_UP=new gt(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ls={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Se={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function ri(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Yr(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ri(o,s,t+1/3),this.g=ri(o,s,t),this.b=ri(o,s,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=Ls[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qe(t.r),this.g=Qe(t.g),this.b=Qe(t.b),this}copyLinearToSRGB(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return se.fromWorkingColorSpace(Ot.copy(this),t),Math.round(Gt(Ot.r*255,0,255))*65536+Math.round(Gt(Ot.g*255,0,255))*256+Math.round(Gt(Ot.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ot.copy(this),e);let n=Ot.r,i=Ot.g,s=Ot.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ot.copy(this),e),t.r=Ot.r,t.g=Ot.g,t.b=Ot.b,t}getStyle(t=we){se.fromWorkingColorSpace(Ot.copy(this),t);let e=Ot.r,n=Ot.g,i=Ot.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Se),this.setHSL(Se.h+t,Se.s+e,Se.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Se),t.getHSL(Pn);let n=jn(Se.h,Pn.h,e),i=jn(Se.s,Pn.s,e),s=jn(Se.l,Pn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ut;Ut.NAMES=Ls;function io(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ht(r){let t={};for(let e=0;e<r.length;e++){let n=io(r[e]);for(let i in n)t[i]=n[i]}return t}var so=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ro=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,oo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ao=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,co=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ho=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,po=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,go=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_o=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yo=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,So=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,To=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ao=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ro=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Co=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Po=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Io=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Do=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,No="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fo=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oo=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zo=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ko=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vo=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ho=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Go=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qo=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$o=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jo=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ko=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jo=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ta=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ea=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,na=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ia=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sa=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ra=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,oa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aa=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ca=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,la=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ha=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ua=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,da=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pa=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ma=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ga=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_a=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ya=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,va=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ba=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ma=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sa=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ea=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ta=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Aa=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ra=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ca=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ia=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,La=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Da=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ua=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Na=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fa=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oa=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ba=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,za=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ka=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Va=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ha=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ga=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xa=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qa=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ya=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Za=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$a=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ja=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ka=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qa=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ja=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ic=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ac=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_c=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ec=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ac=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ic=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lc=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Oc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:so,alphahash_pars_fragment:ro,alphamap_fragment:oo,alphamap_pars_fragment:ao,alphatest_fragment:co,alphatest_pars_fragment:lo,aomap_fragment:ho,aomap_pars_fragment:uo,batching_pars_vertex:fo,batching_vertex:po,begin_vertex:mo,beginnormal_vertex:go,bsdfs:_o,iridescence_fragment:yo,bumpmap_pars_fragment:xo,clipping_planes_fragment:vo,clipping_planes_pars_fragment:bo,clipping_planes_pars_vertex:Mo,clipping_planes_vertex:So,color_fragment:wo,color_pars_fragment:Eo,color_pars_vertex:To,color_vertex:Ao,common:Ro,cube_uv_reflection_fragment:Co,defaultnormal_vertex:Po,displacementmap_pars_vertex:Io,displacementmap_vertex:Lo,emissivemap_fragment:Do,emissivemap_pars_fragment:Uo,colorspace_fragment:No,colorspace_pars_fragment:Fo,envmap_fragment:Oo,envmap_common_pars_fragment:Bo,envmap_pars_fragment:zo,envmap_pars_vertex:ko,envmap_physical_pars_fragment:Ko,envmap_vertex:Vo,fog_vertex:Ho,fog_pars_vertex:Go,fog_fragment:Wo,fog_pars_fragment:Xo,gradientmap_pars_fragment:qo,lightmap_pars_fragment:Yo,lights_lambert_fragment:Zo,lights_lambert_pars_fragment:$o,lights_pars_begin:Jo,lights_toon_fragment:Qo,lights_toon_pars_fragment:jo,lights_phong_fragment:ta,lights_phong_pars_fragment:ea,lights_physical_fragment:na,lights_physical_pars_fragment:ia,lights_fragment_begin:sa,lights_fragment_maps:ra,lights_fragment_end:oa,logdepthbuf_fragment:aa,logdepthbuf_pars_fragment:ca,logdepthbuf_pars_vertex:la,logdepthbuf_vertex:ha,map_fragment:ua,map_pars_fragment:da,map_particle_fragment:fa,map_particle_pars_fragment:pa,metalnessmap_fragment:ma,metalnessmap_pars_fragment:ga,morphinstance_vertex:_a,morphcolor_vertex:ya,morphnormal_vertex:xa,morphtarget_pars_vertex:va,morphtarget_vertex:ba,normal_fragment_begin:Ma,normal_fragment_maps:Sa,normal_pars_fragment:wa,normal_pars_vertex:Ea,normal_vertex:Ta,normalmap_pars_fragment:Aa,clearcoat_normal_fragment_begin:Ra,clearcoat_normal_fragment_maps:Ca,clearcoat_pars_fragment:Pa,iridescence_pars_fragment:Ia,opaque_fragment:La,packing:Da,premultiplied_alpha_fragment:Ua,project_vertex:Na,dithering_fragment:Fa,dithering_pars_fragment:Oa,roughnessmap_fragment:Ba,roughnessmap_pars_fragment:za,shadowmap_pars_fragment:ka,shadowmap_pars_vertex:Va,shadowmap_vertex:Ha,shadowmask_pars_fragment:Ga,skinbase_vertex:Wa,skinning_pars_vertex:Xa,skinning_vertex:qa,skinnormal_vertex:Ya,specularmap_fragment:Za,specularmap_pars_fragment:$a,tonemapping_fragment:Ja,tonemapping_pars_fragment:Ka,transmission_fragment:Qa,transmission_pars_fragment:ja,uv_pars_fragment:tc,uv_pars_vertex:ec,uv_vertex:nc,worldpos_vertex:ic,background_vert:sc,background_frag:rc,backgroundCube_vert:oc,backgroundCube_frag:ac,cube_vert:cc,cube_frag:lc,depth_vert:hc,depth_frag:uc,distanceRGBA_vert:dc,distanceRGBA_frag:fc,equirect_vert:pc,equirect_frag:mc,linedashed_vert:gc,linedashed_frag:_c,meshbasic_vert:yc,meshbasic_frag:xc,meshlambert_vert:vc,meshlambert_frag:bc,meshmatcap_vert:Mc,meshmatcap_frag:Sc,meshnormal_vert:wc,meshnormal_frag:Ec,meshphong_vert:Tc,meshphong_frag:Ac,meshphysical_vert:Rc,meshphysical_frag:Cc,meshtoon_vert:Pc,meshtoon_frag:Ic,points_vert:Lc,points_frag:Dc,shadow_vert:Uc,shadow_frag:Nc,sprite_vert:Fc,sprite_frag:Oc},Y={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},ws={basic:{uniforms:Ht([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Ht([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Ht([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Ht([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Ht([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Ht([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Ht([Y.points,Y.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Ht([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Ht([Y.common,Y.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Ht([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Ht([Y.sprite,Y.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Ht([Y.common,Y.displacementmap,{referencePosition:{value:new gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Ht([Y.lights,Y.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ws.physical={uniforms:Ht([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Le=(1+Math.sqrt(5))/2,Je=1/Le,Wl=[new gt(-Le,Je,0),new gt(Le,Je,0),new gt(-Je,0,Le),new gt(Je,0,Le),new gt(0,Le,-Je),new gt(0,Le,Je),new gt(-1,1,-1),new gt(1,1,-1),new gt(-1,1,1),new gt(1,1,1)];var Xl=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);var Zl={[Ji]:Ki,[Qi]:ns,[ts]:is,[ji]:es,[Ki]:Ji,[ns]:Qi,[is]:ts,[es]:ji};var Bc={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Ds(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,d,f,p;if(n&&(s=Gc(r,t,s,e)),r.length>80*e){a=l=r[0],c=h=r[1];for(let m=e;m<i;m+=e)d=r[m],f=r[m+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return gn(s,o,e,a,c,p,0),o}};function Ds(r,t,e,n,i){let s,o;if(i===tl(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Es(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Es(s,r[s],r[s+1],o);return o&&zn(o,o.next)&&(yn(o),o=o.next),o}function De(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(zn(e,e.next)||At(e.prev,e,e.next)===0)){if(yn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gn(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Zc(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?kc(r,n,i,s):zc(r)){t.push(c.i/e|0),t.push(r.i/e|0),t.push(l.i/e|0),yn(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=Vc(De(r),t,e),gn(r,t,e,n,i,s,2)):o===2&&Hc(r,t,e,n,i,s):gn(De(r),t,e,n,i,s,1);break}}}function zc(r){let t=r.prev,e=r,n=r.next;if(At(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<s?i<o?i:o:s<o?s:o,d=a<c?a<l?a:l:c<l?c:l,f=i>s?i>o?i:o:s>o?s:o,p=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=p&&Ke(i,a,s,c,o,l,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kc(r,t,e,n){let i=r.prev,s=r,o=r.next;if(At(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,h=i.y,d=s.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,m=h<d?h<f?h:f:d<f?d:f,y=a>c?a>l?a:l:c>l?c:l,x=h>d?h>f?h:f:d>f?d:f,M=ui(p,m,t,e,n),R=ui(y,x,t,e,n),b=r.prevZ,_=r.nextZ;for(;b&&b.z>=M&&_&&_.z<=R;){if(b.x>=p&&b.x<=y&&b.y>=m&&b.y<=x&&b!==i&&b!==o&&Ke(a,h,c,d,l,f,b.x,b.y)&&At(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=y&&_.y>=m&&_.y<=x&&_!==i&&_!==o&&Ke(a,h,c,d,l,f,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=M;){if(b.x>=p&&b.x<=y&&b.y>=m&&b.y<=x&&b!==i&&b!==o&&Ke(a,h,c,d,l,f,b.x,b.y)&&At(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=R;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=x&&_!==i&&_!==o&&Ke(a,h,c,d,l,f,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vc(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!zn(i,s)&&Us(i,n,n.next,s)&&_n(i,s)&&_n(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),yn(n),yn(n.next),n=r=s),n=n.next}while(n!==r);return De(n)}function Hc(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kc(o,a)){let c=Ns(o,a);o=De(o,o.next),c=De(c,c.next),gn(o,t,e,n,i,s,0),gn(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Gc(r,t,e,n){let i=[],s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=Ds(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Jc(l));for(i.sort(Wc),s=0;s<i.length;s++)e=Xc(i[s],e);return e}function Wc(r,t){return r.x-t.x}function Xc(r,t){let e=qc(r,t);if(!e)return t;let n=Ns(e,r);return De(n,n.next),De(e,e.next)}function qc(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,d;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&Ke(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),_n(e,r)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&Yc(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function Yc(r,t){return At(r.prev,r,t.prev)<0&&At(t.next,r,r.next)<0}function Zc(r,t,e,n){let i=r;do i.z===0&&(i.z=ui(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,$c(i)}function $c(r){let t,e,n,i,s,o,a,c,l=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,l*=2}while(o>1);return r}function ui(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Jc(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ke(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Kc(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Qc(r,t)&&(_n(r,t)&&_n(t,r)&&jc(r,t)&&(At(r.prev,r,t.prev)||At(r,t.prev,t))||zn(r,t)&&At(r.prev,r,r.next)>0&&At(t.prev,t,t.next)>0)}function At(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function zn(r,t){return r.x===t.x&&r.y===t.y}function Us(r,t,e,n){let i=Ln(At(r,t,e)),s=Ln(At(r,t,n)),o=Ln(At(e,n,r)),a=Ln(At(e,n,t));return!!(i!==s&&o!==a||i===0&&In(r,e,t)||s===0&&In(r,n,t)||o===0&&In(e,r,n)||a===0&&In(e,t,n))}function In(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ln(r){return r>0?1:r<0?-1:0}function Qc(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Us(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function _n(r,t){return At(r.prev,r,r.next)<0?At(r,t,r.next)>=0&&At(r,r.prev,t)>=0:At(r,t,r.prev)<0||At(r,r.next,t)<0}function jc(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Ns(r,t){let e=new di(r.i,r.x,r.y),n=new di(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Es(r,t,e,n){let i=new di(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function di(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tl(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var On=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Ts(t),As(n,t);let o=t.length;e.forEach(Ts);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,As(n,e[c]);let a=Bc.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Ts(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function As(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}function Dn(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function el(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var je=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fi=class extends je{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:os,endingEnd:os}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case as:s=t,a=2*e-n;break;case cs:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case as:o=t,c=2*n-e;break;case cs:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),y=m*m,x=y*m,M=-f*x+2*f*y-f*m,R=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*m+1,b=(-1-p)*x+(1.5+p)*y+.5*m,_=p*x-p*y;for(let w=0;w!==a;++w)s[w]=M*o[h+w]+R*o[l+w]+b*o[c+w]+_*o[d+w];return s}},pi=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*d+o[c+f]*h;return s}},mi=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},oe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dn(e,this.TimeBufferType),this.values=Dn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dn(t.times,Array),values:Dn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Un:e=this.InterpolantFactoryMethodDiscrete;break;case oi:e=this.InterpolantFactoryMethodLinear;break;case Qn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Un;case this.InterpolantFactoryMethodLinear:return oi;case this.InterpolantFactoryMethodSmooth:return Qn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&el(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qn,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[f+m]||y!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};oe.prototype.TimeBufferType=Float32Array;oe.prototype.ValueBufferType=Float32Array;oe.prototype.DefaultInterpolation=oi;var Ue=class extends oe{constructor(t,e,n){super(t,e,n)}};Ue.prototype.ValueTypeName="bool";Ue.prototype.ValueBufferType=Array;Ue.prototype.DefaultInterpolation=Un;Ue.prototype.InterpolantFactoryMethodLinear=void 0;Ue.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends oe{};gi.prototype.ValueTypeName="color";var _i=class extends oe{};_i.prototype.ValueTypeName="number";var yi=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Te.slerpFlat(s,0,o,l-a,o,l,c);return s}},Bn=class extends oe{InterpolantFactoryMethodLinear(t){return new yi(this.times,this.values,this.getValueSize(),t)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ne=class extends oe{constructor(t,e,n){super(t,e,n)}};Ne.prototype.ValueTypeName="string";Ne.prototype.ValueBufferType=Array;Ne.prototype.DefaultInterpolation=Un;Ne.prototype.InterpolantFactoryMethodLinear=void 0;Ne.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends oe{};xi.prototype.ValueTypeName="vector";var vi=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},nl=new vi,bi=class{constructor(t){this.manager=t!==void 0?t:nl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei="\\[\\]\\.:\\/",il=new RegExp("["+Ei+"]","g"),Ti="[^"+Ei+"]",sl="[^"+Ei.replace("\\.","")+"]",rl=/((?:WC+[\/:])*)/.source.replace("WC",Ti),ol=/(WCOD+)?/.source.replace("WCOD",sl),al=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ti),cl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ti),ll=new RegExp("^"+rl+ol+al+cl+"$"),hl=["material","materials","bones","map"],Mi=class{constructor(t,e,n){let i=n||Et.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Et=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(il,"")}static parseTrackName(t){let e=ll.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);hl.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Mi;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $l=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rs}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rs);var kn=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],st=(r,t,e=1)=>[r[0]+t[0]*e,r[1]+t[1]*e,r[2]+t[2]*e],ue=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],jt=r=>{let t=Math.hypot(...r)||1;return[r[0]/t,r[1]/t,r[2]/t]},tn=(r,t)=>`#${[1,3,5].map(e=>Math.round(parseInt(r.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join("")}`,bt=(r,t)=>{let e=[0,0,0];return r.forEach((n,i)=>{e=st(e,ue(n,r[(i+1)%r.length]))}),{points:r,facing:jt(e),...t}},de=(r,t,e=t)=>[bt(r,t),bt([...r].reverse(),e)],pt=(r,t,e,n)=>K(r,t,e,"#fff").map(i=>({...i,colour:void 0,...n}));function rt(r,t,e,n,i=6){let s=kn(t,r),o=jt(s),a=jt(Math.abs(o[1])>.9?ue(o,[0,0,1]):ue(o,[0,1,0])),c=ue(a,o),l=[],h=(p,m)=>{let y=(m+.5)/i*2*Math.PI,[x,M]=e[p];return st(st(st(r,s,x),a,Math.cos(y)*M),c,Math.sin(y)*M)},d=p=>st(r,s,e[p][0]);for(let p=0;p+1<e.length;p++)for(let m=0;m<i;m++){let y=[h(p,m),h(p,m+1),h(p+1,m+1),h(p+1,m)],x=y.reduce((b,_)=>st(b,_,.25),[0,0,0]),M=st(d(p),kn(d(p+1),d(p)),.5),R=typeof n=="function"?n(p,m):n;l.push({points:y.filter((b,_)=>{let w=y[(_+1)%4];return Math.hypot(...kn(b,w))>1e-4}),facing:st(jt(kn(x,M)),o,-(e[p+1][1]-e[p][1])/Math.max(.004,(e[p+1][0]-e[p][0])*Math.hypot(...s))),...R})}let f=typeof n=="function"?n(0,0):n;for(let[p,m]of[[0,-1],[e.length-1,1]])e[p][1]>.004&&l.push({points:Array.from({length:i},(y,x)=>h(p,x)),facing:[o[0]*m,o[1]*m,o[2]*m],...f});return l.filter(p=>p.points.length>2)}function Fs(r){let t=r.count??1,e=r.finish,n={finish:e??"velvet"},i={finish:e??"tapestry"},s={finish:e??"ruched"},o={finish:e??"fringe"},a=t>1?.57:.58,c=a*t/2,l=[],h=.42,d=-.4;for(let x=0;x<t;x++){let M=-c+x*a+.004,R=M+a-.008,b=[[.3,h-.03],[.325,h+.005],[.4,h+.012],[.445,h-.02],[.462,h-.1],[.45,-.24]];b.slice(1).forEach(([A,D],C)=>l.push({points:[[M,b[C][0],b[C][1]],[R,b[C][0],b[C][1]],[R,A,D],[M,A,D]],facing:[0,C<2?.1:1,C<3?1:.1],...C>2?i:n})),x&&l.push(...pt([M-.01,.3,M-.002,.44],-.2,h-.03,{colour:"#3c3d38"}));let _=(M+R)/2,w=a*(t>1?.39:.45),u=a*(t>1?.52:.73),g=14,v=.43,S=t>1?.98:1.02,T=A=>Math.sign(A)*Math.abs(A)**.78,N=(A,D)=>{let C=[[_-w+A,v,D]],B=F=>D-(F-v)*.2;for(let F=0;F<=g;F++){let z=Math.PI-F/g*Math.PI,P=u-A,V=v+.25+T(Math.sin(z))*(S-v-.25-A);C.push([_+T(Math.cos(z))*P,V,B(V)])}return C.push([_+w-A,v,D]),C},E=N(.055,-.2),L=N(.022,-.165),U=N(0,-.2),I=N(.004,-.32);l.push({points:[...E].reverse(),facing:[0,.2,1],...i});for(let A=0;A+1<E.length;A++){let D=(B,F,z)=>l.push({points:[B[A],B[A+1],F[A+1],F[A]],facing:z,...n}),C=[(E[A][0]+E[A+1][0])/2-_,(E[A][1]+E[A+1][1])/2-.68,0];D(E,L,st([0,0,1],C,-.6)),D(L,U,st([0,0,1],C,1.5)),D(U,I,C)}l.push({points:I,facing:[0,0,-1],...n})}t>1&&l.push(...pt([-c,.4,c,.82],-.36,-.29,n));let f=[[0,.42],[-.004,.52],[.012,.585],[.055,.63],[.115,.637],[.17,.605],[.195,.55],[.18,.5],[.148,.47],[.138,.14]],p=[d,-.15,.12,.33,h],m=[.13,.085,.035,.005,0];for(let x of[-1,1]){let M=(R,b)=>{let[_,w]=f[R];return[x*(c+_),w+(w>.45?m[b]:0),p[b]]};for(let R=0;R+1<p.length;R++)for(let b=0;b+1<f.length;b++){let[_,w]=f[b],[u,g]=f[b+1];l.push({points:[M(b,R),M(b+1,R),M(b+1,R+1),M(b,R+1)],facing:[-(g-w)*x,u-_,1e-4],...n})}if(l.push({points:f.map((R,b)=>M(b,p.length-1)).concat([[x*c,.14,h]]),facing:[0,0,1],...s},{points:f.map((R,b)=>M(b,0)).concat([[x*c,.14,d]]),facing:[0,0,-1],...n}),!e){let R=[[.105,.14],[.142,.14],[.15,.46],[.176,.53],[.15,.578],[.12,.54],[.112,.46]];l.push({points:R.map(([b,_])=>[x*(c+b),_,h+.012]),facing:[0,0,1],colour:"#6b2c1d"}),R.forEach((b,_)=>{let w=R[(_+1)%R.length];l.push({points:[[x*(c+b[0]),b[1],h],[x*(c+w[0]),w[1],h],[x*(c+w[0]),w[1],h+.012],[x*(c+b[0]),b[1],h+.012]],facing:[(w[1]-b[1])*x,-(w[0]-b[0]),0],colour:"#5a2418"})})}}let y=c+.14;l.push(...pt([-c,.14,c,.3],h-.06,h-.005,s),{points:[[-y,.14,d],[y,.14,d],[y,.52,d],[-y,.52,d]],facing:[0,0,-1],...n});for(let x of pt([-y-.008,.018,y+.008,.15],d-.006,h+.016,o))Math.abs(x.facing[1])<.5&&l.push(x);if(r.colour){let[x,M,R]=[c-.21,.63,-.03],b=.2,_=[-1,-.45,.45,1],w=(u,g,v)=>{let S=(1-_[u]**4)*(1-_[g]**4)*.075*v,T=_[u]*b*(1-.06*(1-Math.abs(_[g]))),N=_[g]*b*(1-.06*(1-Math.abs(_[u]))),E=.35,L=T*Math.cos(E)-N*Math.sin(E),U=T*Math.sin(E)+N*Math.cos(E);return[x+L,M+U*.93-S*.3,R-U*.36+S]};for(let u=0;u<3;u++)for(let g=0;g<3;g++)for(let v of[1,-1])l.push({points:[w(u,g,v),w(u+1,g,v),w(u+1,g+1,v),w(u,g+1,v)],facing:[0,.36*v,v],colour:r.colour})}return l}var ul={colour:"#7b4423"};function Os(){let r=[],t=ul,e=[[0,.012],[.32,.019],[.42,.013],[.46,.021],[.52,.014],[.76,.024],[.88,.015],[1,.018]],n=[[-.17,-.19],[.17,-.19],[.215,-.08],[.225,.08],[.19,.19],[0,.205],[-.19,.19],[-.225,.08],[-.215,-.08]];r.push({points:n.map(([f,p])=>[f,.45,p]),facing:[0,1,0],...t},{points:n.map(([f,p])=>[f*.92,.41,p*.92]),facing:[0,-1,0],...t}),n.forEach((f,p)=>{let m=n[(p+1)%n.length];r.push({points:[[f[0],.45,f[1]],[m[0],.45,m[1]],[m[0]*.92,.41,m[1]*.92],[f[0]*.92,.41,f[1]*.92]],facing:[f[0]+m[0],-.1,f[1]+m[1]],...t})});let i=(f,p)=>[[f*.215,0,p*.225],[f*.145,.415,p*.14]];for(let f of[-1,1]){for(let p of[-1,1])r.push(...rt(...i(f,p),e,t));r.push(...rt([f*.19,.15,-.195],[f*.19,.15,.195],[[0,.008],[.3,.013],[.5,.017],[.7,.013],[1,.008]],t,5))}r.push(...rt([-.19,.15,0],[.19,.15,0],[[0,.008],[.35,.013],[.5,.017],[.65,.013],[1,.008]],t,5));let s=f=>-.165-(f-.45)*.22,o=f=>-.035*(1-(f/.21)**2);for(let f of[-.175,-.088,0,.088,.175]){let p=Math.abs(f)>.1?1.35:1;r.push(...rt([f*.94,.45,s(.45)+o(f)*.6],[f*1.05,.79,s(.79)+o(f)],[[0,.007],[.2,.011],[.26,.007],[.55,.013],[.75,.008],[.82,.012],[1,.007]].map(([m,y])=>[m,y*p]),t,5))}let a=[-.232,-.2,-.12,-.055,.055,.12,.2,.232],c=[.865,.888,.892,.902,.902,.892,.888,.865],l=[.81,.79,.784,.784,.784,.784,.79,.81],h=.02,d=(f,p,m)=>[a[f],p,s(p)+o(a[f])+m*h/2];for(let f=0;f+1<a.length;f++)for(let p of[1,-1]){let m=f===3,y=m?[[l[f],.832],[.862,c[f]]]:[[0,0]];m?y.forEach(([x,M])=>r.push({points:[d(f,x,p),d(f+1,x,p),d(f+1,M,p),d(f,M,p)],facing:[0,.2*p,p],...t})):r.push({points:[d(f,l[f],p),d(f+1,l[f+1],p),d(f+1,c[f+1],p),d(f,c[f],p)],facing:[0,.2*p,p],...t}),p>0&&r.push({points:[d(f,c[f],1),d(f+1,c[f+1],1),d(f+1,c[f+1],-1),d(f,c[f],-1)],facing:[0,1,0],...t},{points:[d(f,l[f],1),d(f+1,l[f+1],1),d(f+1,l[f+1],-1),d(f,l[f],-1)],facing:[0,-1,0],...t})}for(let[f,p]of[[.832,1],[.862,-1]])r.push({points:[d(3,f,1),d(4,f,1),d(4,f,-1),d(3,f,-1)],facing:[0,p,0],...t});return r}function Bs(r){let[t,e]=r.size,n=30,i=r.draw??1,s=-i*.2,o=[],a=t>.6?.6:1,[c,l,h,d]=r.tuck??[0,1,0,1],f=[0,.3,.55,.8,1],p=(m,y)=>{let x=s+i*(m/n*t+Math.sin(m*2.3)*.05*(t/n)*8*(m>0&&m<n?.12:0)),M=y===1?-e+Math.sin(m*1.3)*.008:-e*y,R=Math.max(0,-M-d)/Math.max(.01,e-d),b=((m%2?.036:-.02)+Math.sin(m*1.7)*.01)*a*(.75+.35*y),_=(x-c)/l;return[x,M,b-h*Math.min(1,R*1.35)*Math.exp(-(_**4))]};for(let m=0;m<n;m++)for(let y=0;y+1<f.length;y++){let x=[p(m,f[y+1]),p(m+1,f[y+1]),p(m+1,f[y]),p(m,f[y])],M=i>0?x:[x[1],x[0],x[3],x[2]],R=r.colour?m%2?tn(r.colour,.84):r.colour:m%2?"#20233a":"#272b42";o.push(...de(M,{colour:R}).map(b=>({...b,split:!0})))}for(let m=1;m<n;m+=4){let y=s+i*(m/n)*t;for(let x of K([y-.003,-.012,y+.003,.044],-.021,.021,"#8f7034"))o.push({...x,split:!0})}return o}function zs(r){let t=r.size[0],e={colour:"#b08d47"},n=rt([-t/2,0,.07],[t/2,0,.07],[[0,.012],[1,.012]],e,7);for(let i of[-1,1])n.push(...rt([i*(t/2),0,.07],[i*(t/2+.06),0,.07],[[0,.013],[.15,.02],[.3,.012],[.6,.026],[.85,.02],[1,.002]],e,7),...K([i*(t/2-.12)-.012,-.012,i*(t/2-.12)+.012,.012],0,.07,"#a07f3e"));return n}function ks(r){let t=r.count??5,e={colour:"#b3904a"},n=[...rt([0,0,0],[0,-.38,0],[[0,.045],[.05,.05],[.09,.012],[.7,.012],[.74,.03],[.86,.04],[.93,.022],[.97,.01],[1,.012]],e,8)];for(let i=0;i<t;i++){let s=i/t*2*Math.PI+.3,o=[Math.cos(s),0,Math.sin(s)],a=(m,y)=>[o[0]*m,y,o[2]*m],c=[a(.03,-.3),a(.07,-.2),a(.13,-.155),a(.19,-.17),a(.21,-.215)];for(let m=0;m+1<c.length;m++)n.push(...rt(c[m],c[m+1],[[0,.006],[1,.006]],e,4).filter(y=>y.points.length===4));let l=6,h=a(.215,-.21),d=(m,y,x)=>[h[0]+Math.cos(m/l*2*Math.PI)*y,h[1]+x,h[2]+Math.sin(m/l*2*Math.PI)*y],f={colour:"#d9d6cb",lit:["#ffdda6",.95]},p={colour:"#e6e2d6",lit:["#ffeccb",1.1]};for(let m=0;m<l;m++)n.push(...de([d(m,.02,0),d(m+1,.02,0),d(m+1,.062,-.05),d(m,.062,-.05)],f,p),...de([d(m,.062,-.05),d(m+1,.062,-.05),d(m+.8,.08,-.11),d(m+.5,.098,-.15),d(m+.2,.08,-.11)],f,p))}return n}function Vs(r){let t=r.size?.[0]??.36,e=5,n={finish:"pine"},i=a=>Array.from({length:e+1},(c,l)=>{let h=l/e*(Math.PI/2),d=t*(.86+.14*Math.abs(Math.cos(2*h)));return[Math.cos(h)*d,a,Math.sin(h)*d]}),s=i(.022),o=i(0);return[{points:[[0,.022,0],...s],facing:[0,1,0],...n},{points:[[0,0,0],...o],facing:[0,-1,0],...n},...s.slice(1).map((a,c)=>({points:[o[c],o[c+1],a,s[c]],facing:[o[c][0]+o[c+1][0],0,o[c][2]+o[c+1][2]],...n}))]}function Hs(r){let t=r.size?.[0]??1,e=r.colour==="#e3d2b0",n={colour:"#b3904a"},i={colour:"#1b1c20"},s={colour:"#e3d2b0"},o=12,a=.27*t,c=.43*t,l=(d,f,p)=>[Math.cos(d/o*2*Math.PI)*f*t,p,Math.sin(d/o*2*Math.PI)*f*t],h=e?[...rt([0,0,0],[0,.03*t,0],[[0,.075],[.6,.07],[1,.05]],i,10),...rt([0,.03*t,0],[0,.29*t,0],[[0,.036],[.15,.026],[.35,.03],[.5,.02],[.68,.028],[.8,.014],[.9,.02],[1,.008]],s,7)]:[...rt([0,0,0],[0,.29*t,0],[[0,.065],[.06,.062],[.1,.035],[.16,.018],[.5,.016]],i,8),...rt([0,.145*t,0],[0,.31*t,0],[[0,.024],[.08,.024],[.14,.012],[.8,.014],[1,.01]],n,8)];for(let d=0;d<o;d++)h.push(...de([l(d,.15,a),l(d+1,.15,a),l(d+1,.055,c),l(d,.055,c)],{colour:e?"#232a49":"#1d1c1f",lit:["#3a2a18",.35]},{colour:"#e9dfc6",lit:["#ffd89a",1.1]}));return h.map(d=>{let f=d.points.reduce((p,m)=>st(p,m,1/d.points.length),[0,0,0]);return d.lit&&d.lit[1]<1?{...d,facing:[f[0],.4*t*.1,f[2]]}:d.lit?{...d,facing:[-f[0],-.01,-f[2]]}:d})}function Gs(r){let t=r.size?.[1]??1.5,e=[...en(.15,.26,"#7b5a45",12)],n=["#26351f","#1f2c1a","#30422a"],i=5,s=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<15;o++){let a=o*2.4,c=(o+1)/15,l=[Math.cos(a)*(.1+.2*s()),.42+(t-.45)*c,Math.sin(a)*(.1+.2*s())],h=[l[0]*.15,.25+(t-.6)*c*.8,l[2]*.15];e.push(...rt(h,l,[[0,.005],[1,.003]],{colour:"#4a4a30"},3).filter(d=>d.points.length===4));for(let d=0;d<7;d++){let f=d/7*2*Math.PI+s(),p=.09+.05*s(),m=[Math.cos(f),0,Math.sin(f)],y=[-m[2]*.024,0,m[0]*.024],x=st(st(l,m,p*.5),[0,-.012,0]),M=st(st(l,m,p),[0,-.06-.03*s(),0]);e.push(...de([l,st(x,y),M,st(x,y,-1)],{colour:n[d%3]}))}}return t>1&&e.push(...rt([0,.2,0],[0,t-.3,0],[[0,.012],[1,.007]],{colour:"#4d4030"},5)),e}function Ws(r){let t=r.size[1];return[...K([-.008,-t,.008,0],-.002,.002,"#2b3f63"),...en(.05,.07,"#1f2320",8).map(e=>({...e,points:e.points.map(([n,i,s])=>[n,i-t-.05,s])})),...xn(30,.11,.05,.014,["#27331f","#1f2a1b","#34442a"],23,.07).map(e=>({...e,points:e.points.map(([n,i,s])=>[n,i-t-.05,s])}))]}function Xs(){let r=rt([0,0,0],[0,.36,0],[[0,.05],[.12,.066],[.45,.085],[.7,.09],[.86,.075],[.95,.05],[1,.054]],(n,i)=>({colour:(n*5+i*3)%7===0?"#df9465":(n*3+i*5)%8===0?"#5f6a4e":"#eee3d2"}),14),t=77,e=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<11;n++){let i=n*2.4,s=n/11,o=[Math.cos(i)*(.05+.13*e()),.42+.22*s,Math.sin(i)*(.05+.13*e())],a=jt([o[0],.12,o[2]]),c=jt(ue(a,[0,1,0])),l=ue(c,a);r.push(...rt([0,.35,0],o,[[0,.003],[1,.003]],{colour:"#4a5a35"},3).filter(h=>h.points.length===4));for(let h=0;h<6;h++){let d=h/6*2*Math.PI,f=st([c[0]*Math.cos(d),c[1]*Math.cos(d),c[2]*Math.cos(d)],l,Math.sin(d)),p=ue(a,f),m=st(st(o,f,.034),a,.018);r.push(...de([o,st(m,p,.013),st(st(o,f,.07),a,.006),st(m,p,-.013)],{colour:h%2?"#f3efe4":"#e8e2d2"}))}}for(let n=0;n<5;n++)r.push(...rt([0,.35,0],[Math.cos(n*1.9)*.17,.85+.06*(n%3),Math.sin(n*1.9)*.12],[[0,.002],[1,.0015]],{colour:"#a58d5a"},3).filter(i=>i.points.length===4));return[...r,...xn(36,.17,.09,.02,["#2c3c25","#3b4d30","#23301d"],41,.38)]}function qs(){let t=(n,i,s)=>[Math.sin(n/28*2*Math.PI)*i,Math.cos(n/28*2*Math.PI)*i,s],e=[];for(let n=0;n<28;n++){let i=t(n+.5,1,0);e.push({points:[t(n,.165,0),t(n+1,.165,0),t(n+1,.16,.03),t(n,.16,.03)],facing:i,colour:"#3a2115"},{points:[t(n,.16,.03),t(n+1,.16,.03),t(n+1,.112,.018),t(n,.112,.018)],facing:[0,0,1],colour:"#4a2a1a"})}e.push({points:Array.from({length:28},(n,i)=>t(i,.113,.016)),facing:[0,0,1],colour:"#e6ddc4"});for(let n=0;n<12;n++){let i=n/12*2*Math.PI;for(let s of n%3?[-.5,.5]:[-1,0,1]){let o=i+s*.06,a=(c,l)=>[Math.sin(o)*c+Math.cos(o)*l,Math.cos(o)*c-Math.sin(o)*l,.0175];e.push({points:[a(.078,-.0022),a(.078,.0022),a(.1,.0022),a(.1,-.0022)],facing:[0,0,1],colour:"#2a2622"})}}return e}function Ys(){let r="#7e8187",t="#1d1e21",n=[...K([-.192,0,.192,.5],-.34,-.008,"#17181a")],i=[[.02,.078],[.105,.03],[.142,.1],[.25,.03],[.286,.074],[.367,.05],[.424,.036]];for(let[o,a]of i)n.push(...K([-.18,o,.18,o+a],-.01,.002,r).slice(0,5));let s=(o,a,c,l,h=t,d=.004)=>n.push(...K([o,a,c,l],0,d,h).slice(0,5));s(-.165,.035,-.05,.075),s(-.035,.035,.07,.08);for(let o=0;o<3;o++)s(.09,.034+o*.018,.165,.045+o*.018,"#4c4f55");s(-.165,.165,-.06,.212),s(-.045,.165,.07,.212),s(-.125,.183,-.1,.192,"#d8d8d2",.006),s(0,.183,.025,.192,"#d8d8d2",.006),s(.09,.19,.165,.23,"#2b2d31");for(let o=0;o<10;o++)s(-.14+o*.014,.3,-.138+o*.014,.345,"#33353a"),s(-.143+o*.014,.318+o*5%4*.005,-.135+o*.014,.324+o*5%4*.005,"#c9ccd0",.008);n.push(...rt([.045,.325,0],[.045,.325,.022],[[0,.027],[.9,.025],[1,.022]],{colour:"#2c2e32"},14));for(let o of[-.12,-.08,-.04])n.push(...rt([o,.265,0],[o,.265,.012],[[0,.007],[1,.006]],{colour:"#3a3c41"},7));s(.095,.3,.165,.345,"#a9adb3"),s(-.12,.378,.02,.408);for(let o=0;o<8;o++)s(.095+o%4*.018,.382+Math.floor(o/4)*.014,.107+o%4*.018,.391+Math.floor(o/4)*.014,"#d3d6da",.006);return s(-.12,.434,.03,.45),s(-.166,.342,-.161,.347,"#b2352c",.005),[...n,...K([-.18-.016,.47,.18+.016,.53],-.345,-.004,"#26272b")]}function Zs(){let r={finish:"pine"},t=.082,e=.84,n=.145,i=(s,o,a,c)=>pt([a-.071,s,a+.071,o],c-.12,c,{colour:"#3a3a3d"}).map(l=>l.facing[2]>.5?{...l,colour:void 0,finish:"cds"}:l);return[...pt([-t,0,-t+.012,e],-n,0,r),...pt([t-.012,0,t,e],-n,0,r),...pt([-t,e-.012,t,e],-n,0,r),...i(.01,e-.014,0,-.006),...i(e,e+.16,.006,-.01),...i(e+.16,e+.27,-.006,-.014),...i(e+.27,e+.36,.004,-.008)]}var $s=()=>{let r=(t,e,n)=>pt(t,e-.1,e,{colour:"#1c1c1e"}).map(i=>i.facing[2]>.5?{...i,colour:void 0,finish:"videos",crop:n}:i);return[...r([-.14,0,.06,.19],0,[0,.55]),...[0,1,2].flatMap(t=>K([-.13+t*.006,.19+t*.0262,.058+t*.006,.215+t*.0262],-.1,-.004,["#c9a13b","#2f4d78","#6b2f4c","#a8a294"][t])),...r([.075,0,.14,.19],-.01,[.6,.8])]};function Js(r){let[t,e]=r.size,n=r.count??5,i=t/2,s=.23,o=[],a={finish:"pine",grain:{across:!0}},c=e/(n-.35),l=19,h=()=>(l=l*16807%2147483647)/2147483647;for(let d=0;d<n;d++){let f=d*c;o.push(...pt([-i,f,i,f+.022],0,s,{...a,grain:{across:!0,shift:d*.17}}),...pt([-i,f-.03,i,f+.004],s-.02,s+.004,{...a,grain:{across:!0,shift:d*.31}}));for(let p=-i+.02;p<i-.08;){let m=h()<.2,y=Math.min(i-.015-p,m?.17+h()*.05:.16+h()*.24),x=m?.05+h()*.06:Math.min(c-.06,.2+h()*.05),M=s-.03-h()*.03,R=h()*(1-y/.75),b={colour:"#d9d0b8"};if(m)for(let _=0,w=f+.022;_<3&&w<f+x;_++){let u=.018+h()*.018;o.push(...K([p+h()*.01,w,p+y-h()*.015,w+u],M-.15,M,["#7a2f2a","#e3dcc8","#2b3f6b","#c39a3e","#3a5142"][Math.floor(h()*5)])),w+=u}else o.push(...pt([p,f+.022,p+y,f+.022+x],M-.15,M,b).map(_=>_.facing[2]>.5?{..._,colour:void 0,finish:"books",crop:[R,R+y/.75]}:Math.abs(_.facing[0])>.5?{..._,colour:"#4a3a33"}:_));p+=y+(h()<.25?.05:.004)}}return o}function Ks(){let r={colour:"#24262a"},t=rt([0,0,0],[0,.03,0],[[0,.045],[.4,.042],[1,.012]],r,10),e=n=>{let i=n/14,s=.02*Math.sin(i*Math.PI);return[Math.cos(i*7.5)*s,.03+i*.2,Math.sin(i*7.5)*s]};for(let n=0;n<14;n++)t.push(...rt(e(n),e(n+1),[[0,.007],[1,.007]],r,5).filter(i=>i.points.length===4));return[...t,...rt([0,.23,0],[0,.255,0],[[0,.008],[.6,.026],[1,.024]],r,10)]}var nn={finish:"darkwood"};function Qs(r,t,e,n=()=>e){let i=Math.max(2,Math.round((t-r)/.115)),s=(t-r)/i,o=.036,a=.009,c=[];for(let l=0;l<i;l++){let h=r+(l+.5)*s,d=n(h),f=[[h-o,.05,0],[h+o,.05,0],[h+o,d-.045,0],[h,d,0],[h-o,d-.045,0]],p={...nn,grain:{shift:l*.37%1}},m=y=>f.map(x=>[x[0],x[1],y]);c.push({points:m(a),facing:[0,0,1],...p},{points:m(-a),facing:[0,0,-1],...p});for(let y of[1,2,3,4]){let x=f[y],M=f[(y+1)%5];c.push({points:[[x[0],x[1],-a],[M[0],M[1],-a],[M[0],M[1],a],[x[0],x[1],a]],facing:[M[1]-x[1],x[0]-M[0],0],...p})}}for(let l of[.2,e-.24])c.push(...pt([r,l,t,l+.07],-a-.034,-a,{...nn,grain:{across:!0}}));return c}var fl=(r,t)=>pt([r-.045,0,r+.045,t],-.075,.015,nn);function js(r){let[t,e]=r.size,n=Math.max(1,Math.round(t/1.8)),i=Qs(-t/2,t/2,e);for(let s=0;s<=n;s++)i.push(...fl(-t/2+t*s/n,e+.02).map(o=>({...o,points:o.points.map(([a,c,l])=>[a,c,l-.045])})));return i}function tr(r){let[t,e]=r.size,n=Qs(.02,t,e,d=>e-.07*Math.sin((d-.02)/(t-.02)*Math.PI)),i={colour:"#1d1d1e"},s=[.05,.24,-.026],o=[t-.05,e-.2,-.026],a=jt(st(o,s,-1)),c=ue(a,[0,0,1]),l=.032,h=(d,f,p)=>st(st(d,c,f*l),[0,0,p]);n.push(bt([h(o,1,-.012),h(s,1,-.012),h(s,-1,-.012),h(o,-1,-.012)],nn),bt([h(s,1,-.012),h(o,1,-.012),h(o,1,.014),h(s,1,.014)],nn),bt([h(o,-1,-.012),h(s,-1,-.012),h(s,-1,.014),h(o,-1,.014)],nn));for(let d of[.235,e-.205])n.push(...pt([-.02,d-.014,.3,d+.014],.009,.014,i));return n.push(...pt([t-.1,e*.62,t+.03,e*.62+.025],.009,.022,i)),n}function er(r){let[t,e]=r.size,n=12,i=7,s=[],o=Math.abs(Math.round(r.at[0]*971+r.at[1]*577))+3,a=o,c=()=>(a=a*16807%2147483647)/2147483647,l=(p,m)=>1+.12*Math.sin(p*3+o)*Math.sin(m*4+o*.7)+.08*Math.sin(p*5-m*3+o),h=(p,m,y=1)=>{let x=p/n*2*Math.PI,M=m/i*Math.PI*.86,R=l(x,M)*y;return[Math.sin(M)*Math.cos(x)*(t/2)*R,e*(.42+.56*Math.cos(M)*R),Math.sin(M)*Math.sin(x)*(t/2)*.85*R]},d=[0,e*.42,0],f=p=>{let m=p.reduce((y,x)=>st(y,x,1/p.length),[0,0,0]);s.push({points:p,facing:st(m,d,-1),finish:"hedge"})};for(let p=0;p<n;p++)for(let m=0;m<i;m++)f(m?[h(p,m),h(p+1,m),h(p+1,m+1),h(p,m+1)]:[h(0,0),h(p,1),h(p+1,1)]);for(let p=0;p<90;p++){let m=h(c()*n,.3+c()*(i-1.2),.97),y=jt(st(m,d,-1)),x=jt(ue(y,[c()-.5,c(),c()-.5])),M=.05+.05*c(),R=st(st(m,y,M),[0,.02,0]),b=["#4d5f2b","#3e5024","#5c6e34","#46582a"][p%4];s.push(...de([st(m,x,-.02),st(st(m,y,M*.55),x,.026),R,st(st(m,y,M*.55),x,-.026)],{colour:b}))}return s}var Ai={finish:"teak"};function Vn(r,t,e,n,i=n){let s=0;r.forEach((a,c)=>{let l=r[(c+1)%r.length];s+=a[0]*l[1]-l[0]*a[1]});let o=s>0?r:[...r].reverse();return[{points:o.map(([a,c])=>[a,c,e]),facing:[0,0,1],...n},{points:o.map(([a,c])=>[a,c,t]),facing:[0,0,-1],...n},...o.map((a,c)=>{let l=o[(c+1)%o.length];return{points:[[a[0],a[1],t],[l[0],l[1],t],[l[0],l[1],e],[a[0],a[1],e]],facing:[l[1]-a[1],a[0]-l[0],0],...i}})]}var ae=(r,t,e,n,i=n)=>Vn(r.map(([s,o])=>[s,-o]),t,e,n,i).map(s=>({...s,points:s.points.map(([o,a,c])=>[o,c,-a]),facing:[s.facing[0],s.facing[2],-s.facing[1]]}));function sr(r){let t=r.size?.[0]??1,e=.34,n=.47,i=.018,s="#1b1b1c",o="#4b4c4e",a=[],c=(u,g,v,S)=>pt(u,g,v,S);a.push(...c([-e,i,e,n],-.3,-.018,Ai).filter(u=>u.facing[2]<.5).map(u=>({...u,grain:{across:Math.abs(u.facing[2])<.5}}))),a.push(...It(-.3,-.4,[-e+.03,.03,e-.03,n-.03],[-.24,.05,.2,n-.11],"#26231f").slice(0,4),...It(-.4,-.45,[-.24,.05,.2,n-.11],[-.2,.08,.14,n-.17],"#1f1d1a"));let l=.012,h=[[-e-.004,i-.004,e+.004,i+l],[-e-.004,n-l,e+.004,n+.004],[-e-.004,i+l,-e+l,n-l],[e-l,i+l,e+.004,n-l]];for(let u of h)a.push(...K(u,-.022,.006,o));let d=[-.312,.142],f=[.05,.43],p=(u,g,v)=>{let[S,T,N,E]=[d[0]+u,d[1]-u,f[0]+u,f[1]-u],L=[];for(let[U,I,A]of[[T-g,N+g,-1],[T-g,E-g,0],[S+g,E-g,1],[S+g,N+g,2]])for(let D=0;D<=4;D++){let C=(A+D/4)*(Math.PI/2);L.push([U+Math.cos(C)*g,I+Math.sin(C)*g,v])}return L},m=p(0,.035,-.003),y=p(.006,.033,.002),x=p(.028,.036,-.012),M=(u,g)=>a.push({points:u,facing:[0,0,1],...Ai,grain:{across:!0,shift:g}}),R=-.004,b=(u,g,v,S)=>[[u,g,R],[v,g,R],[v,S,R],[u,S,R]];M(b(-e+l,i+l,e-l,f[0]),.3),M(b(-e+l,f[1],e-l,n-l),.3),M(b(-e+l,f[0],d[0],f[1]),.3),M(b(d[1],f[0],e-l,f[1]),.3),[[d[1],f[0]],[d[1],f[1]],[d[0],f[1]],[d[0],f[0]]].forEach(([u,g],v)=>M([[u,g,R],...m.slice(v*5,v*5+5).map(S=>[S[0],S[1],R])],.3));for(let u=0;u<m.length;u++){let g=(u+1)%m.length;a.push(bt([m[u],m[g],y[g],y[u]],{colour:s}),bt([y[u],y[g],x[g],x[u]],{colour:"#232324"}))}a.push({points:x.map(u=>st(u,[0,0,.001])),facing:[0,0,1],finish:"crt"});let _=[.168,.314],w=(u,g,v,S=-.004)=>a.push(...K(u,S,g,v).slice(0,5));w([_[0],.262,_[1],.436],.002,s);for(let u=0;u<8;u++){let g=_[0]+.012+u*.0158;w([g,.394,g+.0115,.418],.007,"#2f2f31"),w([g+.004,.424,g+.007,.427],.0026,"#cfcdc4")}w([_[0]+.01,.352,_[1]-.01,.378],.0035,"#262628"),w([_[0]+.05,.363,_[0]+.096,.3665],.0042,"#a9a79d");for(let u=0;u<4;u++){let g=_[0]+.024+u*.0328;a.push(...rt([g,.319,0],[g,.319,.018],[[0,.0115],[.2,.0108],[1,.0092]],{colour:"#2c2c2e"},12)),w([g-.001,.32,g+.001,.329],.0192,"#d8d6cd",.017)}w([_[0]+.052,.272,_[0]+.094,.291],.0055,"#303032"),w([_[0]+.071,.28,_[0]+.075,.284],.0062,"#e6e4da"),w([_[0],.052,_[1],.254],-5e-4,"#4a2d1b");for(let u=0;u<20;u++){let g=.056+u*.0099;a.push(...pt([_[0]+.004,g,_[1]-.004,g+.0058],-5e-4,.004,{...Ai,grain:{across:!0,shift:u*.13}}).slice(0,5))}return a.push(...K([-e+.05,0,e-.05,i],-.26,-.05,"#1c1a18")),a.map(u=>({...u,points:u.points.map(([g,v,S])=>[g*t,v*t,S*t])}))}function rr(r){let[t,e]=r.size,n=t/2,i=e/2,s={finish:"stained"},o=[],a=.75,c=.13,l=.016,h=[[0,a],[l*.75,a-l*.3],[l,a-l],[l,a-.034],[l*.6,a-.044],[-.05,a-.045]],d=([_,w])=>[[-n-_+l,w,-i-_+l],[n+_-l,w,-i-_+l],[n+_-l,w,i+_-l],[-n-_+l,w,i+_-l]];for(let _=0;_+1<h.length;_++){let w=d(h[_]),u=d(h[_+1]);for(let g=0;g<4;g++){let v=(g+1)%4,S=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]][g];o.push({points:[w[g],w[v],u[v],u[g]],facing:[S[0],_<2?.8-_*.4:_>2?-1:0,S[2]],...s,grain:{across:g%2===0,shift:g*.2}})}}let f=n-l,p=i-l,m=(_,w,u,g,v)=>o.push({points:[[_,a,w],[u,a,w],[u,a,g],[_,a,g]],facing:[0,1,0],...s,grain:v});m(-f,-p,f,-p+c,{across:!0,shift:.1}),m(-f,p-c,f,p,{across:!0,shift:.52});let y=4;for(let _=0;_<y;_++)m(-f+_*2*f/y,-p+c,-f+(_+1)*2*f/y,p-c,{shift:_*.23});o.push({points:d(h[5]).map(_=>[_[0],a-.045,_[2]]),facing:[0,-1,0],...s});let x=[[.17,a-.045],[.168,.665],[.13,.63],[.105,.585],[.11,.54],[.14,.505],[.155,.45],[.15,.39],[.125,.34],[.12,.3],[.135,.265],[.125,.225],[.112,.18],[.12,.13],[.15,.085]],M=[...x,...[...x].reverse().map(([_,w])=>[-_,w])],R=Math.min(.31,n-.04),b=[[-R,0],[-R+.07,0],[-R+.1,.018],[R-.1,.018],[R-.07,0],[R,0],[R+.004,.035],[R-.03,.058],[R-.1,.068],[.15,.088],[-.15,.088],[-R+.1,.068],[-R+.03,.058],[-R-.004,.035]];for(let _ of[-1,1]){let w=_*(i-.22);o.push(...Vn(M,w-.02,w+.02,s),...Vn(b,w-.036,w+.036,{...s,grain:{across:!0}}),...pt([-.27,a-.075,.27,a-.045],w-.03,w+.03,{...s,grain:{across:!0}})),o.push(...pt([-.019,.37,.019,.46],Math.min(w,w+_*.075),Math.max(w,w+_*.075),s),...pt([-.009,.345,.009,.5],w+_*.036-.013,w+_*.036+.013,s))}return o.push(...pt([-.015,.36,.015,.47],-i+.24,i-.24,s)),o}var ml=(r,t=4)=>Math.max(0,1-Math.abs(r)**t)**.5;function vn(r,t,e,n,i,s,o){let c=[],l=Array.from({length:7},(y,x)=>Math.sin((x/6*2-1)*(Math.PI/2))),h=Math.cos(i),d=Math.sin(i),f=Math.cos(s),p=Math.sin(s),m=(y,x,M)=>{let R=l[y],b=l[x],_=1-.07*(1-Math.abs(R)*Math.abs(b))*Math.max(Math.abs(R),Math.abs(b)),w=n*((1-R**4)*(1-b**4))**.5*M*(1+.06*Math.sin(R*5+b*3+r[0]*9)),u=R*t*_,g=b*e*_,v=u*f-g*p,S=u*p+g*f;return[r[0]+v,r[1]+S*h+w*d,r[2]-S*d+w*h]};for(let y=0;y<6;y++)for(let x=0;x<6;x++)for(let M of[1,-1]){let R=[m(y,x,M),m(y+1,x,M),m(y+1,x+1,M),m(y,x+1,M)];c.push(bt(M>0?R:R.reverse(),{colour:o}))}return c}var Gn=(r,t,e=.56,n=.05)=>(i,s,o,a,c)=>{let l=[],h=r-.045,d=t-.06,f=[.03,.065,.11,c],p=Array.from({length:13},(_,w)=>-h+w/12*2*h),m=[...[...f].reverse().map(_=>-h-_),...p,...f.map(_=>h+_)],y=Math.max(2,Math.round((Math.min(o,d)-s)/.115)),x=[...Array.from({length:y+1},(_,w)=>s+w/y*(Math.min(o,d)-s)),...o>d?f.map(_=>d+_):[]],M=_=>_<.07?_*_/.14:_-.035,R=_=>.066*(1-Math.exp(-_/.035)),b=(_,w)=>{let u=Math.max(0,Math.abs(_)-h),g=Math.max(0,w-d),v=Math.hypot(u,g)>0?Math.max(u,g):0,S=Math.min(1,Math.abs(_)/h),T=u>0&&g>0?.74:1,N=n*ml(S,2.5)+(.006*Math.sin(w*9+_*5)+.005*Math.sin(_*14-w*5))*(1-S**4),E=.007*Math.sin((u>0?w:_)*17)*Math.min(1,v/.1);return[Math.sign(_)*(Math.min(Math.abs(_),h)+(R(u)+(u>0?E:0)+i*Math.min(1,u/.05))*T),e+N+i-M(v),Math.min(w,d)+(R(g)+(g>0?E:0)+i*Math.min(1,g/.05))*T]};for(let _=0;_+1<m.length;_++)for(let w=0;w+1<x.length;w++){let u=[[m[_],x[w+1]],[m[_+1],x[w+1]],[m[_+1],x[w]],[m[_],x[w]]],g=bt(u.map(([v,S])=>b(v,S)),typeof a=="string"?{colour:a}:{finish:a.finish});l.push(typeof a=="string"?g:{...g,print:u.map(([v,S])=>[v/a.tile[0],-S/a.tile[1]])})}return l.map(_=>({..._,split:!0}))};function or(r){let n=[],i={colour:r.colour??"#ab9478"},s={colour:"#9c866b"},o=b=>{let _=Math.abs(b);return _>.86?1.02-((_-.86)/.14)**2*.09:1.03+.17*Math.max(0,Math.cos(_/.8*(Math.PI/2)))**1.15},a=26,c=.7+.03,l=(b,_)=>[[-c+b,.2,_],[c-b,.2,_],...Array.from({length:a+1},(w,u)=>{let g=1-2*u/a;return[g*(c-b),o(g)-b,_]})],h=l(0,.012),d=l(0,.075),f=l(.014,.092),p=l(.034,.092),m=l(.045,.078),y=(b,_,w)=>{for(let u=1;u<b.length;u++){let g=(u+1)%b.length;n.push(bt([b[u],b[g],_[g],_[u]],w))}};y(h,d,i),y(d,f,s),y(f,p,s),y(p,m,s),n.push({points:m,facing:[0,0,1],...i});let x=.06,M=[[-.7,.09],[.7,.09],[.7,2.02-x],[.7-x*.3,2.02-x*.3],[.7-x,2.02],[-.7+x,2.02],[-.7+x*.3,2.02-x*.3],[-.7,2.02-x]];n.push(...ae(M,.13,.37,i));for(let[b,_]of[[-1,.16],[1,.16],[-1,2.02-.12],[1,2.02-.12]])n.push(...rt([b*(.7-.1),0,_],[b*(.7-.1),.13,_],[[0,.014],[.6,.023],[1,.026]],{finish:"pine"},8));n.push(...ae([[-.7+.02,.1],[.7-.02,.1],[.7-.02,2.02-.04],[-.7+.02,2.02-.04]],.37,.52,{colour:"#ecebe7"}));let R=(...b)=>n.push(...Gn(.7,2.02)(...b));R(0,.5,2.02+.1,"#e9e9e8",.19),R(.026,.48,.76,"#a4a8ad",.17),R(.024,1.4,1.84,"#7f848b",.24);for(let b of[-1,1])n.push(...vn([b*.35,.69,.19],.34,.215,.085,.42,b*.03,"#9da1a7"),...vn([b*.34,.655,.35],.33,.2,.08,.85,-b*.05,"#efefed"));return n}var nr=.165,ar=(r,t)=>r.finish?{finish:r.finish,tile:[nr*6,nr*5]}:r.colour??t;function cr(r){let t=(r.size?.[0]??.86)/2,e=r.size?.[1]??1.92,n={finish:"pine"},i=[],s={colour:"#d9d4c8"},o=ar(r,"#3d5a9c");for(let l of[-1,1])i.push(...pt([l>0?t-.05:-t,0,l>0?t:-t+.05,.86],0,.045,n));let a={...n,grain:{across:!0}};i.push(...pt([-t+.05,.74,t-.05,.83],.008,.036,a),...pt([-t+.05,.36,t-.05,.45],.008,.036,a));for(let l=0;l<6;l++){let h=-t+.05+(l+.5)/6*(2*t-.1);i.push(...pt([h-.018,.45,h+.018,.74],.014,.03,n))}i.push(...ae([[-t+.01,.05],[t-.01,.05],[t-.01,e-.02],[-t+.01,e-.02]],.06,.33,s),...ae([[-t+.03,.05],[t-.03,.05],[t-.03,e-.055],[-t+.03,e-.055]],.33,.48,{colour:"#ecebe7"}));for(let l of[-1,1])for(let h of[.2,e-.16])i.push(...rt([l*(t-.08),0,h],[l*(t-.08),.06,h],[[0,.02],[1,.022]],{colour:"#2a2927"},8));let c=Gn(t-.012,e-.02,.515,.045);return[...i,...c(0,.645,e+.1,o,.2),...c(.022,.44,.66,"#eceae4",.14),...vn([0,.6,.25],.32,.2,.075,1.15,.02,"#f0eee9")]}function lr(r){let[t,e]=r.size??[1.98,.92],n=t/2,i={colour:"#1c1c1f"},s=[],o=1.72,a=.019,c=.03,l=e-.03,h=r.colour??"#33488f",d=.36,f=1.28,p=(b,_,w=a,u=7)=>s.push(...rt(b,_,[[0,w],[1,w]],i,u));for(let b of[-1,1]){let _=b*(n-a);for(let u of[c,l])p([_,0,u],[_,o-.09,u]),s.push(...rt([_,0,u],[_,.03,u],[[0,.024],[1,.024]],i,7));let w=[[_,o-.09,c],[_,o-.03,c+.025],[_,o,c+.09],[_,o,l-.09],[_,o-.03,l-.025],[_,o-.09,l]];for(let u=0;u+1<w.length;u++)p(w[u],w[u+1]);for(let[u,g]of[[d-.03,.76],[f-.03,o]]){p([_,u,c],[_,u,l],.014,6),g<o&&p([_,g,c],[_,g,l],.014,6);for(let v=1;v<6;v++){let S=c+(l-c)*v/6;p([_,u,S],[_,g,S],.008,5)}}}for(let b of[d,f]){for(let _ of[c,l])s.push(...pt([-n+a,b-.05,n-a,b],_-.012,_+.012,i));for(let _=1;_<12;_++){let w=-n+t*_/12;s.push(...pt([w-.012,b-.022,w+.012,b-.014],c,l,i))}}let m=n-.5;p([-n+a,f+.3,c],[n-a,f+.3,c],.012,6),p([-n+a,f+.3,l],[m,f+.3,l],.014,6),p([m,f,l],[m,f+.3,l],.014,6);for(let b=1;b<7;b++){let _=-n+(m+n)*b/7;p([_,f,l],[_,f+.3,l],.007,5)}for(let b of[m+.06,n-.09])p([b,0,l+.05],[b,f+.22,l+.035],.014,6),p([b,f+.22,l+.035],[b,f+.22,l-.02],.014,6);for(let b=0;b<4;b++)p([m+.06,.28+b*.27,l+.047],[n-.09,.28+b*.27,l+.047],.012,6);let y=e/2-.05,x=t-.09,M=(b,_)=>({...b,points:b.points.map(([w,u,g])=>[g-x/2,u+_,-w+e/2]),facing:[b.facing[2],b.facing[1],-b.facing[0]]}),R=Gn(y-.008,x,.155,.04);for(let b of[d,f])for(let _ of[...ae([[-y+.025,0],[y-.025,0],[y-.025,x-.035],[-y+.025,x-.035]],0,.125,{colour:"#e6e4de"}),...R(0,.605,x+.03,h,.125),...R(.018,.42,.62,"#eceae4",.12),...vn([0,.21,.23],.3,.19,.065,1.3,.03,"#f0eee9")])s.push(M(_,b));return s}function hr(r){let[t,e]=r.size,n=r.colour??"#eceae4";return[...K([-t/2,-.012,t/2,.016],e-.012,e+.012,n),...[-1,-.33,.33,1].flatMap(i=>K([i*(t/2-.05)-.012,-.004,i*(t/2-.05)+.012,.022],0,e-.012,n))]}function ur(r){let[t,e]=r.size,n=r.count??3,i=t/n,s=r.colour??"#ece9e1",o=r.colour?tn(s,.95):"#e2dfd6",a=r.colour?tn(s,.6):"#8d8a82",c=[];c.push(...K([-t/2,0,t/2,.07],0,.004,o),...K([-t/2,e-.075,t/2,e],0,.03,o),...It(.045,.03,[-t/2,e-.03,t/2,e],[-t/2,e-.045,t/2,e],o).slice(0,5));for(let l=0;l<n;l++){let h=-t/2+l*i;c.push(...K([h,.07,h+.028,e-.075],0,.016,o),...K([h+i-.028,.07,h+i,e-.075],0,.016,o));let d=(i-.056-.009)/2;for(let f of[0,1]){let p=h+.031+f*(d+.003),m=p+d,y=.076,x=e-.081,M=.075,R=y+(x-y)*.36;c.push(...K([p-.002,y-.002,m+.002,x+.002],0,.002,a).slice(4,5));let b=.022,_=[[p,y,p+M,x],[m-M,y,m,x],[p+M,y,m-M,y+M*1.2],[p+M,x-M,m-M,x],[p+M,R,m-M,R+M]];for(let g of _)c.push(...K(g,.004,b,s).slice(0,5));for(let[g,v]of[[y+M*1.2,R],[R+M,x-M]]){let S=[p+M,g,m-M,v],T=[p+M+.012,g+.012,m-M-.012,v-.012],N=[p+M+.045,g+.045,m-M-.045,v-.045],E=(A,D)=>[[A[0],A[1],D],[A[2],A[1],D],[A[2],A[3],D],[A[0],A[3],D]],L=E(S,b),U=E(T,b-.012),I=E(N,b-.003);for(let A=0;A<4;A++){let D=(A+1)%4;c.push(bt([L[A],L[D],U[D],U[A]],{colour:o}),bt([U[A],U[D],I[D],I[A]],{colour:s}))}c.push(bt(I,{colour:s}))}let w=f?p+.036:m-.036,u=1.02;c.push(...rt([w,u,b],[w,u,b+.032],[[0,.007],[.4,.006],[.6,.014],[.85,.015],[1,.008]],{colour:"#b1914c"},10))}}return c}function dr(r){let t=r.size[0],e=5,n=[...pt([-t/2,-.045,t/2,.045],0,.018,{finish:"pine",grain:{across:!0}})],i={colour:"#b1914c"},s=a=>-t/2+(a+.5)/e*t;for(let a=0;a<e;a++)n.push(...rt([s(a),.01,.018],[s(a),.018,.075],[[0,.007],[1,.005]],i,6),...rt([s(a),.018,.075],[s(a),.045,.085],[[0,.006],[1,.009]],i,6));let o=[[[0,1.06,.36,.17,"#2b3040",!1],[1,.74,.34,.2,"#7a2530",!0],[3,1.12,.38,.16,"#8a7355",!1],[4,.6,.3,.19,"#2f5a46",!0]],[[0,.56,.3,.2,"#c3a02e",!0],[1,1,.36,.16,"#26262a",!1],[2,.78,.35,.19,"#35548c",!0],[4,1.08,.37,.16,"#5b4a3c",!1]]];for(let[a,c,l,h,d,f]of o[(r.count??0)%2]){let p=s(a),m=12,y=tn(d,.82),x=a*1.7+c*5,M=[[.03,.1,.35],[-.03,.24,.6],[-.1,.72,.85],[-.2,.9,1],[-.45*c,.88,1],[-.75*c,.94,.95],[-c,1,.9]],R=(b,_)=>{let[w,u,g]=M[_],v=b/m*2*Math.PI,S=1+(_>2?.13*(_-2)*.35:0)*Math.sin(v*5+x+_*.3);return[p+Math.cos(v)*(l/2)*u*S*.82,w+(_===M.length-1?.012*Math.sin(v*3+x):0),.024+h/2*(1+Math.sin(v)*g*(Math.sin(v)<0?.98:S))]};for(let b=0;b+1<M.length;b++)for(let _=0;_<m;_++){let w=[R(_,b),R(_+1,b),R(_+1,b+1),R(_,b+1)],u=w.reduce((g,v)=>st(g,v,.25),[0,0,0]);n.push({points:w,facing:[u[0]-p,.02,u[2]-.024-h/2],colour:d,split:!0})}n.push({points:Array.from({length:m},(b,_)=>R(_,M.length-1)),facing:[0,-1,0],colour:y,split:!1});for(let b of[-1,1]){let _=[p+b*l*.33,-.12,.024+h*.55],w=[p+b*l*.41,-.12-c*.5,.024+h*.72];n.push(...rt(_,w,[[0,.05],[.12,.056],[.6,.05],[.94,.042],[1,.044]],{colour:y},8))}f&&n.push(...rt([p,0,.03+h*.75],[p,-.2,.05+h*.95],[[0,.05],[.3,.085],[.7,.07],[1,.02]],{colour:y},9)),n.push(...pt([p-.006,-c+.03,p+.006,-.12],.024+h*.96,.024+h*1.02,{colour:tn(d,.55)}))}return n}var Fe={finish:"beech"},Be="#d6cfba",Yt="#c4bca6",Oe="#8d8877",fr={w:.94,top:.745,part:.2},ir=(r,t,e,n,i)=>{let o=r/2,a=[[-o,t]],c=l=>e+n*Math.cos(l/o*(Math.PI/2));for(let l=0;l<=12;l++){let h=-o+l/12*r,d=o-Math.abs(h),f=d<i?1-Math.sqrt(1-((i-d)/i)**2):0;a.push([h,c(h)-f*i])}return a.push([o,t]),a};function pr(){let{w:r,top:t,part:e}=fr,n=r/2,i=[],s=.018,o=(I,A,D,C,B=Fe)=>{let F=Array.from({length:9},(P,V)=>A+(D-A)*V/8),z=[[.004,D],[.004,A],...F.map(P=>[C(P),P])];return Vn(z,I-s/2,I+s/2,B).map(P=>({...P,points:P.points.map(([V,G,q])=>[q,G,V]),facing:[P.facing[2],P.facing[1],P.facing[0]]}))};i.push(...ae(ir(r,.004,.5,.075,.09),t-.024,t,{...Fe,grain:{across:!0}}));let a=I=>.44-.11*Math.sin(I/(t-.024)*Math.PI);for(let I of[-n+.02,n-.02])i.push(...o(I,0,t-.024,a));i.push(...o(e,.06,t-.024,I=>a(I)-.02),...pt([-n+.03,.24,n-.03,t-.024],.004,.018,Fe)),i.push(...ae([[e,.01],[n-.02,.01],[n-.02,.4],[e,.4]],.06,.078,{...Fe,grain:{across:!0}}));let c=I=>.27-.09*Math.sin((I-t)/.5*Math.PI);for(let I of[-n+.03,n-.03])i.push(...o(I,t,t+.5,c));i.push(...ae(ir(r,.004,.23,.05,.1),t+.5,t+.52,{...Fe,grain:{across:!0}}),...pt([-n+.03,t+.36,n-.03,t+.5],.004,.018,{...Fe,grain:{across:!0}}));let l=t+.052,h=.4,d=.235,f=.385,p=(I,A,D,C)=>i.push(...K(I,A,D,C).slice(0,5));i.push(...rt([0,t,h-.16],[0,t+.03,h-.16],[[0,.125],[.5,.122],[1,.1]],{colour:Yt},18),...rt([0,t+.03,h-.16],[0,l,h-.16],[[0,.06],[1,.08]],{colour:Oe},12));let m=(I,A,D,C,B,F=!1)=>i.push(...It(I,A,D,C,B,F));m(h,h-.012,[-d+.01,l+.01,d-.01,l+f-.01],[-d,l,d,l+f],Be),m(h-.012,h-.1,[-d,l,d,l+f],[-d,l,d,l+f],Be),m(h-.1,h-.33,[-d+.02,l+.015,d-.02,l+f-.012],[-.15,l+.05,.15,l+f-.09],Yt),m(h-.33,h-.38,[-.15,l+.05,.15,l+f-.09],[-.12,l+.08,.12,l+f-.13],Yt,!0);for(let I of[-1,1])i.push(...pt([I>0?d-.02:-d,l,I>0?d:-d+.02,l+f],h-.1,h-.099,{colour:Yt}).slice(5,6));let y=.166,x=l+.075,M=l+f-.032,R=h,b=d-.01,_=l+.01,w=l+f-.01,u=I=>i.push(bt([[I[0],I[1],R],[I[2],I[1],R],[I[2],I[3],R],[I[0],I[3],R]],{colour:Be}));u([-b,_,b,x]),u([-b,M,b,w]),u([-b,x,-y,M]),u([y,x,b,M]);let g=[[-y,x,R],[y,x,R],[y,M,R],[-y,M,R]],v=[[-y+.014,x+.013,R-.016],[y-.014,x+.013,R-.016],[y-.014,M-.013,R-.016],[-y+.014,M-.013,R-.016]];for(let I=0;I<4;I++){let A=(I+1)%4;i.push(bt([g[I],g[A],v[A],v[I]],{colour:Yt}))}i.push(bt(v,{finish:"desktop"}));for(let I of[-1,1])for(let A=0;A<17;A++){let D=x+.012+A*.0145;p([I*.196-.017,D,I*.196+.017,D+.0062],R,R+.0012,Oe)}for(let I=0;I<4;I++)p([-.045+I*.021,l+.034,-.031+I*.021,l+.041],R,R+.004,Yt);i.push(...rt([.075,l+.038,R],[.075,l+.038,R+.008],[[0,.011],[1,.01]],{colour:Yt},12),...K([.101,l+.036,.107,l+.04],R,R+.002,"#3f7a3a").slice(0,5).map(I=>({...I,glow:["#5dff6a",.8]})));let S=(e+n-.02)/2-0,T=.078,N=.092,E=.42,L=.4;i.push(...K([S-N,T,S+N,T+E],.03,L-.02,Yt),...It(L,L-.02,[S-N+.006,T+.006,S+N-.006,T+E-.006],[S-N,T,S+N,T+E],Be).slice(0,5));let U=(I,A)=>p([S-N+.014,T+I,S+N-.014,T+I+A],L,L+.003,Yt);U(.355,.042),U(.307,.042),U(.268,.03),p([S-.06,T+.383,S+.06,T+.386],L+.003,L+.0036,Oe),p([S+.045,T+.362,S+.062,T+.368],L+.003,L+.006,Oe),p([S-.045,T+.281,S+.045,T+.2855],L+.003,L+.0036,"#3a3830"),p([S+.032,T+.271,S+.046,T+.278],L+.003,L+.006,Yt),i.push(...rt([S,T+.215,L],[S,T+.215,L+.007],[[0,.015],[1,.013]],{colour:Yt},14));for(let[I,A]of[[-1,"#5dff6a"],[1,"#ffb13d"]])i.push(...K([S+I*.03-.004,T+.213,S+I*.03+.004,T+.217],L,L+.002,"#5a6a4a").slice(0,5).map(D=>({...D,glow:[A,.7]})));for(let I=0;I<9;I++)p([S-.055,T+.03+I*.013,S+.055,T+.035+I*.013],L,L+8e-4,Oe);return i}function mr(){let{w:r,top:t,part:e}=fr,n=-r/2+.034,i=e-.014,s=t-.115,o=[],a=.4;o.push(...ae([[n,.06],[i,.06],[i,a-.02],[i-.02,a],[n+.02,a],[n,a-.02]],s-.016,s,{...Fe,grain:{across:!0}}));for(let w of[n-.006,i-.002])o.push(...K([w,s-.012,w+.008,s+.012],.06,a-.03,"#7d8084"));let c=n+.03,l=.42,h=a-.03,d=h-.155,f=w=>s+.014+(h-w)/.155*.016,p=[[c,f(h),h],[c+l,f(h),h],[c+l,f(d),d],[c,f(d),d]],m=p.map(([w,,u])=>[w,s+.001,u]);o.push(bt(p,{colour:Be}));for(let w=0;w<4;w++){let u=(w+1)%4;o.push(bt([m[w],m[u],p[u],p[w]],{colour:Yt}))}let y=(w,u,g,v,S,T,N="#e4dfcf")=>{for(let E=0;E<T;E++)for(let L=0;L<S;L++){let I=c+w+(u-w)*L/S+.0018,A=c+w+(u-w)*(L+1)/S-.0018,D=d+g+(v-g)*E/T+.0018,C=d+g+(v-g)*(E+1)/T-.0018,B=.007,F=.002,z=[[I+F,f(C)+B,C-F],[A-F,f(C)+B,C-F],[A-F,f(D)+B,D+F],[I+F,f(D)+B,D+F]],P=[[I,f(C),C],[A,f(C),C],[A,f(D),D],[I,f(D),D]];o.push(bt(z,{colour:N}));for(let V=0;V<4;V++){let G=(V+1)%4;o.push(bt([P[V],P[G],z[G],z[V]],{colour:Oe}))}}};y(.012,.27,.012,.024,12,1,"#cfc8b4"),y(.012,.27,.034,.106,14,4),y(.012,.07,.106,.124,3,1,"#cfc8b4"),y(.07,.205,.106,.124,1,1),y(.205,.27,.106,.124,3,1,"#cfc8b4"),y(.279,.325,.034,.07,3,2,"#cfc8b4"),y(.279,.325,.106,.124,3,1,"#cfc8b4"),y(.334,.408,.034,.124,4,5);let x=i-.085,M=h-.075;o.push(...K([x-.075,s,x+.07,s+.004],M-.085,M+.085,"#2d3552"));let R=10,b=(w,u,g)=>{let v=w/R*2*Math.PI;return[x+Math.cos(v)*.03*u,s+.004+g,M+Math.sin(v)*.052*u]},_=[[1,0],[1,.012],[.78,.026],[.4,.033]];for(let w=0;w+1<_.length;w++)for(let u=0;u<R;u++)o.push(bt([b(u+1,..._[w]),b(u,..._[w]),b(u,..._[w+1]),b(u+1,..._[w+1])],{colour:Be}));return o.push(bt(Array.from({length:R},(w,u)=>b(R-u,..._[3])),{colour:Be}),...K([x-.0012,s+.02,x+.0012,s+.0335],M-.045,M-.012,Oe)),o.push(...de([[x-.002,s+.012,M-.05],[x+.002,s+.012,M-.05],[x+.004,s+.006,.07],[x,s+.006,.07]],{colour:Yt})),o}function gr(r){let t={colour:r.colour??"#2a3047"},e={colour:"#1d1d1f"},n=[],i=16;for(let o=0;o<5;o++){let a=o/5*2*Math.PI+.3,c=[Math.cos(a),0,Math.sin(a)],l=[c[0]*.26,.062,c[2]*.26];n.push(...rt([c[0]*.03,.1,c[2]*.03],l,[[0,.024],[1,.014]],e,5));let h=[-c[2],0,c[0]];n.push(...rt(st([l[0],.027,l[2]],h,-.022),st([l[0],.027,l[2]],h,.022),[[0,.02],[.1,.027],[.9,.027],[1,.02]],e,10))}n.push(...rt([0,.08,0],[0,.42,0],[[0,.04],[.3,.036],[.31,.024],[1,.022]],e,10),...K([-.1,.41,.1,.432],-.12,.1,"#1d1d1f"));let s=o=>{let a=[[.9,0],[1,.3],[1,.62],[.9,.9],[.55,1]],c=(d,[f,p])=>{let m=d/i*2*Math.PI,y=Math.cos(m),x=Math.sin(m),M=f/(Math.abs(y)**5+Math.abs(x)**5)**.2;return o(y*M,x*M,p)},l=o(0,0,.5),h=d=>{let f=bt(d,t),p=d.reduce((y,x)=>st(y,x,1/d.length),[0,0,0]),m=jt(st(p,l,-1));n.push(f.facing[0]*m[0]+f.facing[1]*m[1]+f.facing[2]*m[2]>0?f:bt([...d].reverse(),t))};for(let d=0;d+1<a.length;d++)for(let f=0;f<i;f++)h([c(f,a[d]),c(f+1,a[d]),c(f+1,a[d+1]),c(f,a[d+1])]);h(Array.from({length:i},(d,f)=>c(f,a[0]))),h(Array.from({length:i},(d,f)=>c(f,a[4])))};return s((o,a,c)=>[o*.215,.43+c*.07-Math.max(0,a)**3*.02,.01+a*.205]),s((o,a,c)=>[o*.19,.79+a*.13,-.215-o*o*-.03-a*.02+c*.05]),n.push(...rt([0,.42,-.1],[0,.44,-.235],[[0,.014],[1,.014]],e,6),...rt([0,.43,-.235],[0,.8,-.225],[[0,.016],[1,.014]],e,6)),n}var Hn={finish:"pine"},Ri={finish:"pine",grain:{across:!0}},Nt=(r,t,e,n=0)=>{let i=r[2]-r[0],s=r[3]-r[1],o=Math.abs(e-t);return K(r,Math.min(t,e),Math.max(t,e),"#fff").map(a=>{let c=a.facing,[l,h]=Math.abs(c[2])>.5?[i,s]:Math.abs(c[1])>.5?[i,o]:[o,s];return{...a,colour:void 0,finish:"pine",grain:{across:l>h,shift:n+r[0]*.7+r[1]*1.3}}})};function _r(r){let t=(r.size?.[0]??.96)/2,e=r.size?.[1]??1.98,n=.055,i=[],s=ar(r,"#f3f2ee");for(let[a,c]of[[0,.92],[e-n,.56]]){for(let l of[-1,1])i.push(...Nt([l>0?t-n:-t,0,l>0?t:-t+n,c],a,a+n,l*.2),...rt([l*(t-n/2),c,a+n/2],[l*(t-n/2),c+.05,a+n/2],[[0,.02],[.3,.018],[.55,.03],[.85,.026],[1,.004]],Hn,10));i.push(...Nt([-t+n,c-.12,t-n,c-.03],a+.012,a+.042),...Nt([-t+n,.3,t-n,.39],a+.012,a+.042,.4));for(let l=0;l<7;l++){let h=-t+n+(l+.5)/7*2*(t-n);i.push(...Nt([h-.017,.39,h+.017,c-.12],a+.018,a+.036))}}for(let a of[-1,1])i.push(...Nt([a>0?t-.03:-t,.2,a>0?t:-t+.03,.34],n,e-n,a*.3));i.push(...ae([[-t+.03,n],[t-.03,n],[t-.03,e-n],[-t+.03,e-n]],.27,.3,Hn),...ae([[-t+.05,.07],[t-.05,.07],[t-.05,e-.13],[-t+.05,e-.13]],.3,.46,{colour:"#ecebe7"}));let o=Gn(t-.032,e-.095,.495,.045);return[...i,...o(0,.645,e+.02,s,.13),...o(.022,.44,.66,"#f4f3ef",.115),...vn([0,.585,.26],.32,.2,.075,1.15,.02,"#f5f4f0")]}var yr=(r,t,e)=>rt([r,t,e],[r,t,e+.034],[[0,.009],[.35,.008],[.6,.018],[.85,.017],[1,.007]],Hn,10);function xr(r){let[t,e]=r.size,n=t/2,i=.54,s=[...Nt([-n+.01,0,n-.01,.09],.01,i-.012),...Nt([-n,.09,n,e-.06],.005,i-.02)];s.push(...It(i+.012,0,[-n-.012,e-.065,n+.012,e-.03],[-n-.012,e-.065,n+.012,e-.03],"#fff").map(o=>({...o,colour:void 0,...Ri})),...It(i+.03,0,[-n-.03,e-.03,n+.03,e],[-n-.03,e-.03,n+.03,e],"#fff").map(o=>({...o,colour:void 0,...Ri})));for(let o of[-1,1]){let a=o<0?-n+.02:.002,c=o<0?-.002:n-.02,l=.11,h=e-.08,d=.075,f=l+(h-l)*.34,p=i-.02;s.push(...Nt([a,l,a+d,h],p,i),...Nt([c-d,l,c,h],p,i,.3),...Nt([a+d,l,c-d,l+d],p,i),...Nt([a+d,h-d,c-d,h],p,i),...Nt([a+d,f,c-d,f+d],p,i));for(let[m,y]of[[l+d,f],[f+d,h-d]]){let x=[a+d+.03,m+.03,c-d-.03,y-.03];s.push(...Nt([a+d,m,c-d,y],p-.001,p+.003,.6),...It(p+.013,p+.003,x,[x[0]-.02,x[1]-.02,x[2]+.02,x[3]+.02],"#fff").map(M=>({...M,colour:void 0,...Hn,grain:{shift:.6+m}})))}s.push(...yr(o<0?c-.035:a+.035,f+.14,i))}return s}function vr(r){let[t,e]=r.size,n=t/2,i=.42,s=r.count??3,o=[...Nt([-n,.07,n,e-.025],.005,i-.016),...Nt([-n-.018,e-.025,n+.018,e],0,i+.018)];for(let l of[-1,1])o.push(...Nt([l<0?-n:n-.11,0,l<0?-n+.11:n,.07],.01,i-.004,l*.2));o.push(...Nt([-n+.11,.04,n-.11,.07],i-.02,i-.004));let a=.085,c=(e-.04-a)/s;for(let l=0;l<s;l++){let h=a+l*c,d=[-n+.028,h+.008,n-.028,h+c-.008];o.push(...It(i+.002,i-.016,[d[0]+.008,d[1]+.008,d[2]-.008,d[3]-.008],d,"#fff").map(f=>({...f,colour:void 0,...Ri,grain:{across:!0,shift:l*.37}})));for(let f of[-1,1])o.push(...yr(f*n*.56,h+c/2,i+.002))}return o}var sn=[7,4];function br(r){let[t,e]=r.size,n=[...r.text];return n.flatMap((i,s)=>{let o=i.charCodeAt(0)-65,a=o%sn[0],c=Math.floor(o/sn[0]),l=(s-n.length/2)*t,h=[a/sn[0],(a+1)/sn[0]],d=[1-(c+1)/sn[1],1-c/sn[1]];return[{points:[[l,0,.002],[l+t,0,.002],[l+t,e,.002],[l,e,.002]],facing:[0,0,1],finish:r.finish,print:[[h[0],d[0]],[h[1],d[0]],[h[1],d[1]],[h[0],d[1]]]}]})}function It(r,t,e,n,i,s=!0){let o=([d,f,p,m],y)=>[[d,f,y],[p,f,y],[p,m,y],[d,m,y]],a=o(e,r),c=o(n,t),h=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]].map((d,f)=>({points:[a[f],a[(f+1)%4],c[(f+1)%4],c[f]],facing:d,colour:i}));return s?[...h,{points:a,facing:[0,0,1],colour:i},{points:c,facing:[0,0,-1],colour:i}]:h}function _l(r){let t="#2f2d2c",e="#232221",s={x:.213,y0:.112,y1:.432},o=-.014,a=[{points:[[-.265,.012,0],[.265,.012,0],[.265,s.y0,0],[-.265,s.y0,0]],facing:[0,0,1],colour:e},{points:[[-.265,s.y1,0],[.265,s.y1,0],[.265,.455,0],[-.265,.455,0]],facing:[0,0,1],colour:e},{points:[[-.265,s.y0,0],[-s.x,s.y0,0],[-s.x,s.y1,0],[-.265,s.y1,0]],facing:[0,0,1],colour:e},{points:[[s.x,s.y0,0],[.265,s.y0,0],[.265,s.y1,0],[s.x,s.y1,0]],facing:[0,0,1],colour:e},{points:[[-s.x,s.y0,0],[s.x,s.y0,0],[s.x-.012,s.y0+.01,o],[-s.x+.012,s.y0+.01,o]],facing:[0,1,1],colour:t},{points:[[-s.x,s.y1,0],[s.x,s.y1,0],[s.x-.012,s.y1-.01,o],[-s.x+.012,s.y1-.01,o]],facing:[0,-1,1],colour:t},{points:[[-s.x,s.y0,0],[-s.x,s.y1,0],[-s.x+.012,s.y1-.01,o],[-s.x+.012,s.y0+.01,o]],facing:[1,0,1],colour:t},{points:[[s.x,s.y0,0],[s.x,s.y1,0],[s.x-.012,s.y1-.01,o],[s.x-.012,s.y0+.01,o]],facing:[-1,0,1],colour:t},{points:[[-s.x+.012,s.y0+.01,o],[s.x-.012,s.y0+.01,o],[s.x-.012,s.y1-.01,o],[-s.x+.012,s.y1-.01,o]],facing:[0,0,1],finish:"crt"}],c=(f,p,m,y,x,M)=>It(x,0,[f,p,m,y],[f,p,m,y],M).slice(0,5),l=[-1,1].flatMap(f=>Array.from({length:5},(p,m)=>c(f*.235-.02,.034+m*.013,f*.235+.02,.039+m*.013,.003,"#454240"))).flat(),h=Array.from({length:5},(f,p)=>c(.02+p*.026,.052,.038+p*.026,.06,.004,"#56524e")).flat(),d=r.size?.[0]??1;return[...a,...It(0,-.15,[-.265,.012,.265,.455],[-.265,.012,.265,.455],t,!1),...It(-.15,-.4,[-.265,.012,.265,.455],[-.17,.03,.17,.36],t),...It(-.4,-.45,[-.11,.06,.11,.26],[-.09,.07,.09,.24],e),...It(-.02,-.34,[-.2,0,.2,.012],[-.15,0,.15,.012],e),...l,...h,...c(-.155,.05,-.105,.064,.005,"#4a4643"),...c(-.085,.054,-.079,.06,.003,"#8c2f26")].map(f=>({...f,points:f.points.map(([p,m,y])=>[p*d,m*d,y*d])}))}var K=(r,t,e,n,i)=>It(e,t,r,r,n).map(s=>({...s,finish:i}));function yl(){let r="#c3c6c8",t="#1f1b1a",e=(n,i,s,o,a)=>K(n,i,s,"#5a4038").map(c=>({...c,glow:[o,a]}));return[...K([-.35,.05,.35,.72],0,.1,t),...It(.24,.1,[-.32,.47,.32,.66],[-.33,.47,.33,.71],"#33271f"),...[.622,.636].flatMap(n=>K([-.17,n,.17,n+.004],.23,.244,r)),...K([-.055,.545,.055,.562],.23,.2435,"#b7923f"),...K([-.335,.452,.335,.472],.1,.25,r),...[-.18,-.06,.06,.18].flatMap(n=>K([n-.052,.2,n+.052,.445],.1,.115,"#6b5a50")),...e([-.235,.216,.235,.232],.14,.156,"#ff7a30",1),...e([-.235,.25,.235,.262],.14,.152,"#e8501c",.7),...[.31,.38].flatMap(n=>K([-.235,n,.235,n+.012],.14,.152,"#8d8078")),...[.205,.275].flatMap(n=>K([-.29,n,.29,n+.006],.222,.228,r)),...[-1,1].flatMap(n=>[...K([n*.298-.012,.19,n*.298+.012,.452],.21,.234,r),...K([n*.252-.006,.19,n*.252+.006,.452],.2,.212,r)]),...K([-.33,.045,.33,.19],.1,.235,"#241e1b"),...K([-.2,.09,.2,.096],.235,.238,"#4a423c"),...[-1,1].flatMap(n=>K([n*.29-.022,0,n*.29+.022,.045],.17,.225,t))]}var Mr=(r,t,e,n,i,s=18)=>Array.from({length:s},(o,a)=>{let c=(l,h)=>[Math.cos(l/s*2*Math.PI)*h,r+Math.sin(l/s*2*Math.PI)*h,n];return{points:t?[c(a,t),c(a,e),c(a+1,e),c(a+1,t)]:[[0,r,n],c(a,e),c(a+1,e)],facing:[0,0,1],colour:i}});function xl(r){let e=[...K([-.13,0,.13,.44],-.26,0,"#201f21")];for(let[a,c]of[[.375,.027],[.275,.05],[.125,.088]])e.push(...Mr(a,0,c*.82,.002,"#141416"),...Mr(a,c*.82,c,.004,"#4b4b50"));if(r.count===0)return e;let n=["#d8d4c8","#2c2b2d","#8d8a84","#ece8dd","#3b3a3c","#a29c90","#c23a35","#5b5956","#dcd6c6","#77736c"],i=a=>(a*37%11-5)*.0011,s=.44,o=a=>{for(let c=0;c<a;c++,s+=.0104)e.push(...K([-.112+i(c+a),s,.03+i(c+a),s+.0098],-.2,-.076,c%3?"#4a494b":"#8f8d8a"))};o(4);for(let a=0;a<10;a++,s+=.0168)for(let c of[0,1])e.push(...K([-.112+c*.071+i(a+c*5),s,-.043+c*.071+i(a+c*5),s+.016],-.19,-.08,n[(a*3+c*7)%n.length]));return o(5),[...e,...K([-.1,s,-.03,s+.105],-.17,-.166,"#e6e1d2")]}var vl=()=>[...K([-.16,0,-.06,.016],-.03,.034,"#e7e2d6"),...K([-.146,.016,-.074,.0165],-.018,.022,"#c98f7c"),...K([-.035,0,.03,.014],0,.05,"#a8302f"),...It(0,-.012,[.04,0,.17,.125],[.04,0,.17,.125],"#eeeade")];function bl(r){let[t,e]=r.size,n=t/2,i=(s,o,a=.012)=>K(s,o-a,o,"#fff","pine");return[...i([-n,0,n,e],.012),...i([-n+.045,.05,n-.03,e-.05],.03,.018),...i([-n+.045,.05,-n+.105,e-.05],.036,.006),...i([n-.09,.05,n-.03,e-.05],.036,.006),...i([-n+.105,e-.12,n-.09,e-.05],.036,.006),...i([-n+.105,.05,n-.09,.13],.036,.006),...[.14,e-.21].flatMap(s=>K([-n+.03,s,-n+.046,s+.07],.012,.04,"#241e1a")),...K([n-.07,e/2,n-.05,e/2+.02],.036,.055,"#5b3a1e")]}function Sr(r,t,e){let[n,i]=r.size,s=n/2,{wide:o,deep:a}=t,c={colour:t.colour,finish:t.finish},l=(p,m)=>[[-s+p,p,m],[s-p,p,m],[s-p,i-p,m],[-s+p,i-p,m]],h=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]],d=(p,m,y,x)=>h.map((M,R)=>({points:[p[R],p[(R+1)%4],m[(R+1)%4],m[R]],facing:[M[0]*y,M[1]*y,x],...c}));return[...t.gilt?d(l(o,.012),l(o+.02,.006),-.5,1).map(p=>({...p,finish:void 0,colour:"#b99a5b"})):[],...d(l(0,0),l(0,a*.7),1,0),...d(l(0,a*.7),l(o*.35,a),.5,1),...d(l(o*.35,a),l(o,.006),-.4,1),{points:l(o,.005),facing:[0,0,1],...e}]}function xn(r,t,e,n,i,s,o){let a=s,c=()=>(a=a*16807%2147483647)/2147483647,l=[];for(let h=0;h<r;h++){let d=(h+c()*.8)/r*2*Math.PI*5,f=t*(.6+c()*.5),p=e*(.6+c()*.6),m=[Math.cos(d),Math.sin(d)],y=4,x=i[h%i.length],M=(R,b)=>{let _=R/y,w=n*(1-_*_)*b;return[m[0]*f*_-m[1]*w,Math.max(o-.12,o+p*4*_*(1-_)-f*.75*_*_*_),m[1]*f*_+m[0]*w]};for(let R=0;R<y;R++)for(let b of[1,-1])l.push({points:[M(R,-1),M(R,1),M(R+1,1),M(R+1,-1)],facing:[0,b,.001],colour:x})}return l}var en=(r,t,e,n=10)=>{let i=(s,o,a)=>[Math.cos(s/n*2*Math.PI)*o,a,Math.sin(s/n*2*Math.PI)*o];return[...Array.from({length:n},(s,o)=>({points:[i(o,r*.75,0),i(o+1,r*.75,0),i(o+1,r,t),i(o,r,t)],facing:[...i(o+.5,1,0)],colour:e})),{points:Array.from({length:n},(s,o)=>i(o,r,t-.004)),facing:[0,1,0],colour:"#3a2c22"}]};function Ml(){let n=(o,a,c)=>[Math.cos(o/14*2*Math.PI)*a,c,Math.sin(o/14*2*Math.PI)*a],i=[];for(let o=0;o<14;o++){let a=n(o+.5,1,0);for(let c of[1,-1])i.push({points:[n(o,.17,-.45),n(o+1,.17,-.45),n(o+1,.1,-.27),n(o,.1,-.27)],facing:[a[0]*c,.2*c,a[2]*c],colour:"#efe6d2",lit:c>0?["#ffce8c",.82]:["#ffe3b4",1]})}let s=K([-.028,-.4,.028,-.32],-.028,.028,"#f4f0e6").map(o=>({...o,lit:["#fff0d0",1.2]}));return[...i,...s,...K([-.004,-.32,.004,0],-.004,.004,"#d9d4c8"),...K([-.04,-.025,.04,0],-.04,.04,"#e9e5da")]}function Sl(r){let[t,e]=r.size,n=r.colour??"#efeeea",i=Math.round(t/.055),s=t/i;return[...K([-t/2,.12,t/2,.12+e],.03,.062,n),...Array.from({length:i},(o,a)=>It(.074,.062,[-t/2+(a+.28)*s,.155,-t/2+(a+.72)*s,.085+e],[-t/2+(a+.1)*s,.145,-t/2+(a+.9)*s,.095+e],n).slice(0,5)).flat(),...[-1,1].flatMap(o=>[...K([o*(t/2+.03)-.008,0,o*(t/2+.03)+.008,.17],.036,.052,n),...K([o*(t/2+.02)-.02,.15,o*(t/2+.02)+.02,.17],.034,.054,n)])]}var wr={"tv-1990s":_l,"gas-fire":yl,speaker:xl,tapes:vl,"cabinet-front":bl,radiator:Sl,pendant:Ml,settee:Fs,"spindle-chair":Os,curtain:Bs,"curtain-pole":zs,chandelier:ks,"corner-shelf":Vs,lamp:Hs,"umbrella-plant":Gs,"hanging-plant":Ws,"vase-of-lilies":Xs,clock:qs,"hi-fi":Ys,"cd-tower":Zs,videos:$s,bookshelf:Js,candlestick:Ks,"picket-fence":js,"picket-gate":tr,bush:er,"tv-1980s":sr,"trestle-table":rr,"double-bed":or,"wardrobe-fronts":ur,"computer-desk":pr,"keyboard-shelf":mr,"desk-chair":gr,"single-bed":cr,"bunk-bed":lr,"curtain-rail":hr,"coat-hooks":dr,"pine-bed":_r,"pine-wardrobe":xr,"chest-of-drawers":vr,letters:br,framed:r=>Sr(r,{wide:.045,deep:.022,colour:r.colour},{finish:r.finish,colour:r.finish?void 0:"#e9e2d0"}),mirror:r=>Sr(r,{wide:wl-.02,deep:.035,gilt:!0,finish:r.finish,colour:r.colour},{colour:"#a9adae"}),"spider-plant":()=>[...en(.075,.12,"#6d3f2c"),...xn(38,.33,.17,.0075,["#5f7a45","#7f9560","#a9b487","#4d6a3a"],7,.12)],"pot-plant":()=>[...en(.045,.06,"#3b2f2b"),...xn(26,.075,.075,.011,["#3f5433","#33472b","#546b41"],11,.06)],dish:()=>[...en(.085,.035,"#4c4a4a",14)]},wl=.095;var Bt=1e-4,on=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],rn=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],Wn=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],ze=r=>{let t=Math.hypot(...r)||1;return[r[0]/t,r[1]/t,r[2]/t]},ke=r=>{let t=0;for(let e=0;e<r.length;e++){let n=r[(e+1)%r.length];t+=r[e][0]*n[1]-n[0]*r[e][1]}return t/2},bn=r=>ke(r)>0?r:[...r].reverse(),Er=r=>ke(r)>0?[...r].reverse():r;function ce(r,t){let e=[];return r.forEach((n,i)=>{let s=r[(i+1)%r.length],o=t(n),a=t(s);if(o>=0&&e.push(n),o>0&&a<0||o<0&&a>0){let c=o/(o-a);e.push([n[0]+(s[0]-n[0])*c,n[1]+(s[1]-n[1])*c])}}),e.filter((n,i)=>{let s=e[(i+1)%e.length];return Math.hypot(n[0]-s[0],n[1]-s[1])>Bt})}function El(r){if(r.length!==4)return[r];let t=ze(Wn(on(r[1],r[0]),on(r[2],r[0])));return Math.abs(rn(on(r[3],r[0]),t))<2e-4?[r]:[[r[0],r[1],r[2]],[r[0],r[2],r[3]]]}var Ci=2.3,Pi=.72;function Tl(r){let t=[],e=[],n=[],i=[],s=u=>r.levels.find(g=>g.id===u);function o(u,g,v,S=!1){let T=[0,0,0];if(u.forEach((L,U)=>{let I=u[(U+1)%u.length];T=[T[0]+(L[1]-I[1])*(L[2]+I[2]),T[1]+(L[2]-I[2])*(L[0]+I[0]),T[2]+(L[0]-I[0])*(L[1]+I[1])]}),Math.hypot(...T)<1e-7)return;T=ze(T),rn(T,g)<0&&(T=[-T[0],-T[1],-T[2]],u=[...u].reverse());let N=Math.abs(T[1])>.999?[1,0,0]:ze([T[2],0,-T[0]]);S&&Math.abs(T[1])>.999&&(N=ze([1-T[0]*T[0],-T[0]*T[1],-T[0]*T[2]]));let E=Wn(T,N);a(u[0],N,E,T,[u.map(L=>{let U=on(L,u[0]);return[rn(U,N),rn(U,E)]})],v)}function a(u,g,v,S,T,N){if(T=T.filter(U=>Math.abs(ke(U))>1e-6),!T.length)return;let E=T.flat(),L=[Math.min(...E.map(U=>U[0])),Math.min(...E.map(U=>U[1])),Math.max(...E.map(U=>U[0])),Math.max(...E.map(U=>U[1]))];t.push({...N,o:u,u:g,v,n:S,polys:T,box:L,chart:[0,0,0,0]})}let c=(u,g)=>u.map(([v,S])=>[v,g,S]);function l(u,g,v,S,T={}){T.top||o(c(u,v),[0,1,0],S),T.bottom||o(c(u,g),[0,-1,0],S);let N=ke(u)>0?1:-1;u.forEach((E,L)=>{if(T.sides?.includes(L))return;let U=u[(L+1)%u.length];o([[E[0],g,E[1]],[U[0],g,U[1]],[U[0],v,U[1]],[E[0],v,E[1]]],[(U[1]-E[1])*N,0,-(U[0]-E[0])*N],S)})}function h(u,g,v,S,T,N=!1){let E=ze(on(g,u)),L=Math.abs(E[1])>.99?[1,0,0]:ze(Wn(E,[0,1,0])),U=Wn(L,E),I=(D,C,B)=>[D[0]+L[0]*C*v/2+U[0]*B*S/2,D[1]+L[1]*C*v/2+U[1]*B*S/2,D[2]+L[2]*C*v/2+U[2]*B*S/2],A=[[-1,-1],[1,-1],[1,1],[-1,1]];A.forEach(([D,C],B)=>{let[F,z]=A[(B+1)%4],P=(D+F)/2,V=(C+z)/2;o([I(u,D,C),I(g,D,C),I(g,F,z),I(u,F,z)],[L[0]*P+U[0]*V,L[1]*P+U[1]*V,L[2]*P+U[2]*V],T)}),N&&(o(A.map(([D,C])=>I(u,D,C)),[-E[0],-E[1],-E[2]],T),o(A.map(([D,C])=>I(g,D,C)),E,T))}function d(u,g,v,S){let T=Math.hypot(g[0]-u[0],g[1]-u[1]),N=[(g[0]-u[0])/T,(g[1]-u[1])/T],E=[];for(let L of r.openings)if(L.y[0]<S&&L.y[1]>v)for(let U of[L.near,L.far]){let I=U.map(C=>{let B=[C[0]-u[0],C[1]-u[1]];return[B[0]*N[0]+B[1]*N[1],Math.abs(B[0]*N[1]-B[1]*N[0])]});if(I[0][1]>.004||I[1][1]>.004)continue;let A=Math.max(0,Math.min(I[0][0],I[1][0])),D=Math.min(T,Math.max(I[0][0],I[1][0]));D-A>.005&&!E.some(C=>C.o===L)&&E.push({o:L,s0:A,s1:D})}return{l:T,d:N,found:E.sort((L,U)=>L.s0-U.s0)}}function f(u,g,v,S,T,N){let E=[(u[0]+g[0])/2,(u[1]+g[1])/2],{l:L,d:U,found:I}=d(u,g,v,typeof S=="number"?S:S(E)),A=B=>typeof S=="number"?S:S([u[0]+U[0]*B,u[1]+U[1]*B]),D=[0,L,...T.filter(B=>B>Bt&&B<L-Bt),...I.flatMap(B=>[B.s0,B.s1])].sort((B,F)=>B-F).filter((B,F,z)=>!F||B-z[F-1]>Bt),C=[];for(let B=0;B+1<D.length;B++){let F=D[B],z=D[B+1],P=(F+z)/2,V=[[v,1/0]];for(let{o:G}of I.filter(q=>q.s0<P&&q.s1>P))V=V.flatMap(([q,Z])=>[[q,Math.min(Z,G.y[0])],[Math.max(q,G.y[1]),Z]]).filter(([q,Z])=>Z-q>.001);for(let[G,q]of V){let Z=Math.min(q,A(F+Bt/2)),J=Math.min(q,A(z-Bt/2));Z<=G+.001&&J<=G+.001||C.push([[F,G],[z,G],[z,Math.max(G,J)],[F,Math.max(G,Z)]])}}return a([u[0],0,u[1]],[U[0],0,U[1]],[0,1,0],[-U[1],0,U[0]],C,N),I}function p(u){let g=[];for(let v of u){let S=g[g.length-1];S&&S.y0===v.y0&&S.plain===v.plain&&Math.hypot(S.to[0]-v.from[0],S.to[1]-v.from[1])<Bt&&Math.abs((S.to[0]-S.from[0])*(v.to[1]-v.from[1])-(S.to[1]-S.from[1])*(v.to[0]-v.from[0]))<Bt?g[g.length-1]={...S,to:v.to,y1:Math.max(S.y1,v.y1)}:g.push({...v})}return g}let m=(u,g)=>({colour:u?.[g],in:u?.in&&Object.values(u.in).some(v=>v[g]!==u[g])?Object.fromEntries(Object.entries(u.in).map(([v,S])=>[v,{colour:S[g]}])):void 0}),y=u=>g=>u.side==="left"?g[0]-u.line:u.side==="back"?g[1]-u.line:u.line-g[1];for(let u of r.rooms){let g=s(u.level),v=u.ceiling??g.ceiling,S=u.sure??"plan",T={layer:g.id,room:u.id,sure:S,inside:!0},N={...T,layer:`${g.id}Top`,sure:"photo",part:"ceiling",tone:"ceiling"},E=bn(u.outline);o(c(bn(u.floorOutline??E),g.floor),[0,1,0],{...T,part:"floor",tone:"floor",finish:u.carpet,sure:u.carpet?"photo":T.sure});let L=u.slopes??[],U=(v-g.floor-Ci)/Pi,I=C=>Math.min(v,...L.map(B=>g.floor+Ci+y(B)(C)*Pi)),A=bn(u.ceilingOutline??E);L.forEach((C,B)=>{let F=y(C),z=ce(bn(u.ceilingOutline??E),P=>U-F(P));L.forEach((P,V)=>{V!==B&&(z=ce(z,G=>y(P)(G)-F(G)))}),z.length>2&&o(z.map(P=>[P[0],g.floor+Ci+F(P)*Pi,P[1]]),[0,-1,0],N),A=ce(A,P=>F(P)-U)}),A.length>2&&o(c(A,v),[0,-1,0],N);let D=u.walls??E.map((C,B)=>({from:C,to:E[(B+1)%E.length],y0:g.floor,y1:v}));for(let C of D){let B=Math.hypot(C.to[0]-C.from[0],C.to[1]-C.from[1]),F=L.flatMap(J=>{let j=y(J),at=j(C.from),tt=j(C.to);return Math.abs(tt-at)<Bt?[]:[(U-at)/(tt-at)*B]}),z=L.length?J=>Math.min(C.y1,I(J)):C.y1,P=(J,j)=>Math.hypot(J[0]-j[0],J[1]-j[1])<.01,V=u.coats?.find(J=>P(J.from,C.from)&&P(J.to,C.to)||P(J.from,C.to)&&P(J.to,C.from)),G=V??u.paint,q={...T,part:"wall",tone:"wall",finish:G?.finish,colour:G?.colour,in:G?.in,sure:G?.sure==="guess"?"guess":S},Z=u.pictureRail&&u.paint?.above&&!V?g.floor+u.pictureRail:0;Z&&Z>C.y0&&Z<C.y1?(f(C.from,C.to,C.y0,typeof z=="number"?Z:J=>Math.min(Z,z(J)),F,q),f(C.from,C.to,Z,z,F,{...q,finish:void 0,colour:void 0,...u.paint.above})):f(C.from,C.to,C.y0,z,F,q)}for(let C of p(D)){let B=Math.hypot(C.to[0]-C.from[0],C.to[1]-C.from[1]),F=[(C.to[0]-C.from[0])/B,(C.to[1]-C.from[1])/B],{found:z}=d(C.from,C.to,C.y0,C.y1),P=[-F[1],F[0]],V=(G,q,Z,J)=>{if(C.y0>G+.02||C.y1<q)return;let j=[[-Z,B+Z]],at=(tt,H)=>{j=j.flatMap(([O,k])=>[[O,Math.min(k,tt)],[Math.max(O,H),k]]).filter(([O,k])=>k-O>.03)};for(let tt of z)tt.o.y[0]<q&&tt.o.y[1]+.07>G&&at(tt.s0-.07,tt.s1+.07);if(u.void){let tt=u.void,H=O=>{let k=C.from[0]+F[0]*O,X=C.from[1]+F[1]*O;return k>tt.x[0]-Bt&&k<tt.x[1]+Bt&&X>tt.z[0]-Bt&&X<tt.z[1]+Bt};if(!J)for(let O=0;O<40;O++)H(B*O/40)&&H(B*(O+1)/40)&&at(B*O/40-.03,B*(O+1)/40)}for(let[tt,H]of j){let O=(xt,Pt)=>[C.from[0]+F[0]*xt+P[0]*Pt,C.from[1]+F[1]*xt+P[1]*Pt],[k,X,nt,it]=[O(tt,0),O(H,0),O(H,Z),O(tt,Z)],ht={...T,part:J?"picture rail":"skirting",tone:"trim",...m(u.paint,J?"rail":"trim")};o([[it[0],G,it[1]],[nt[0],G,nt[1]],[nt[0],q,nt[1]],[it[0],q,it[1]]],[P[0],0,P[1]],ht),o(c([k,X,nt,it],q),[0,1,0],ht),J&&o(c([k,X,nt,it],G),[0,-1,0],ht)}};if(u.skirting&&V(g.floor,g.floor+.14,.018,!1),u.pictureRail&&!C.plain&&V(g.floor+u.pictureRail,g.floor+u.pictureRail+.045,.022,!0),u.coving&&C.y1>v-.01){let G=(H,O)=>{let k=p(D).find(it=>it!==C&&Math.hypot((O?it.to:it.from)[0]-H[0],(O?it.to:it.from)[1]-H[1])<.01);if(!k)return 0;let X=O?[H[0]-k.from[0],H[1]-k.from[1]]:[k.to[0]-H[0],k.to[1]-H[1]],nt=Math.hypot(...X)||1;return Math.sign(X[0]/nt*P[0]+X[1]/nt*P[1])*(O?-1:1)},q=u.coving,Z=q*.9,J=G(C.from,!0)*Z,j=G(C.to,!1)*Z,at=(H,O)=>[C.from[0]+F[0]*H+P[0]*O,C.from[1]+F[1]*H+P[1]*O],tt=[[0,v-q],[Z*.18,v-q*.96],[Z*.42,v-q*.45],[Z,v-q*.1],[Z,v]];for(let H=0;H+1<tt.length;H++){let[[O,k],[X,nt]]=[tt[H],tt[H+1]],it=(xt,Pt,W)=>{let ct=at(xt,Pt);return[ct[0],W,ct[1]]},ht=xt=>xt/Z;o([it(J*ht(O),O,k),it(B-j*ht(O),O,k),it(B-j*ht(X),X,nt),it(J*ht(X),X,nt)],[P[0],-.8,P[1]],{...T,part:"coving",tone:"ceiling"})}}for(let{o:G,s0:q,s1:Z}of z){if(G.id==="bay"||u.id==="bay")continue;let J=.07,j=.02,at={...T,sure:G.sure,part:"frame",tone:"trim",...m(u.paint,"trim")},tt=(O,k)=>[C.from[0]+F[0]*O+P[0]*k,C.from[1]+F[1]*O+P[1]*k],H=(O,k,X,nt,it=j)=>{O=Math.max(O,.002),k=Math.min(k,B-.002),k-O>.004&&l([tt(O,.001),tt(k,.001),tt(k,it),tt(O,it)],X,nt,at,{sides:[0],bottom:G.kind!=="window"&&X<=g.floor+.01})};H(q-J,q,G.y[0],G.y[1]),H(Z,Z+J,G.y[0],G.y[1]),H(q-J,Z+J,G.y[1],G.y[1]+J),G.kind==="window"&&H(q-J-.03,Z+J+.03,G.y[0]-.035,G.y[0],.05)}}}for(let u of r.openings){let g=s(u.level),[v,S]=u.near,[T,N]=u.far,E=[(v[0]+S[0]+T[0]+N[0])/4,(v[1]+S[1]+T[1]+N[1])/4],[L,U]=u.y,I={layer:g.id,part:"reveal",tone:"trim",sure:u.sure,inside:!0,room:u.id};if(Math.hypot(v[0]-T[0],v[1]-T[1])>.01){for(let[B,F]of[[v,T],[S,N]])o([[B[0],L,B[1]],[F[0],L,F[1]],[F[0],U,F[1]],[B[0],U,B[1]]],[E[0]-B[0],0,E[1]-B[1]],{...I,...u.lining});o(c([v,S,N,T],U),[0,-1,0],{...I,...u.lining}),o(c([v,S,N,T],L),[0,1,0],{...I,tone:u.kind==="window"||L>g.floor+.3?"trim":"floor",finish:u.carpet,colour:u.carpet?void 0:u.lining?.colour,in:u.carpet?void 0:u.lining?.in})}let A=Math.hypot(S[0]-v[0],S[1]-v[1]),D=[(S[0]-v[0])/A,(S[1]-v[1])/A],C=ze([T[0]+N[0]-v[0]-S[0],0,T[1]+N[1]-v[1]-S[1]]);if(u.kind==="window"){let F=Math.hypot(E[0]-(v[0]+S[0])/2,E[1]-(v[1]+S[1])/2)*2,z=(k,X,nt=0)=>[v[0]+D[0]*k+C[0]*(F*.7+nt),X,v[1]+D[1]*k+C[2]*(F*.7+nt)],P={...I,part:"window",finish:void 0,colour:"#f3f4f3"},V=(k,X,nt,it=.05,ht=0)=>M(z(k,X,ht),z(k,nt,ht),D,C,it,.06,P),G=(k,X,nt,it=.05,ht=0)=>M(z(X,k,ht),z(nt,k,ht),[0,0],C,it,.06,P);V(.05/2,L,U),V(A-.05/2,L,U),G(L+.05/2,0,A),G(U-.05/2,0,A);let q=[0,...u.uprights??[],1].map(k=>k*A),Z=[0,...u.crossbars??[],1].map(k=>L+(U-L)*k);q.slice(1,-1).forEach(k=>V(k,L,U)),Z.slice(1,-1).forEach(k=>G(k,0,A));let J=0;for(let k=0;k+1<Z.length;k++)for(let X=0;X+1<q.length;X++,J++){let nt=(W,ct)=>W===0||W===ct?.05:.025,it=q[X]+nt(X,q.length-1),ht=q[X+1]-nt(X+1,q.length-1),xt=Z[k]+nt(k,Z.length-1),Pt=Z[k+1]-nt(k+1,Z.length-1);u.openers?.includes(J)&&(V(it+.042/2-.006,xt-.006,Pt+.006,.042,.014),V(ht-.042/2+.006,xt-.006,Pt+.006,.042,.014),G(xt+.042/2-.006,it,ht,.042,.014),G(Pt-.042/2+.006,it,ht,.042,.014),it+=.042,ht-=.042,xt+=.042,Pt-=.042),n.push({points:[z(it,xt),z(ht,xt),z(ht,Pt),z(it,Pt)],out:[C[0],0,C[2]],frosted:!!u.frosted,layer:g.id})}let[j,at]=Math.hypot(T[0]-v[0],T[1]-v[1])<Math.hypot(N[0]-v[0],N[1]-v[1])?[T,N]:[N,T],tt=(k,X)=>{let nt=Math.hypot(at[0]-j[0],at[1]-j[1]);return[j[0]+(at[0]-j[0])/nt*k+C[0]*X,j[1]+(at[1]-j[1])/nt*k+C[2]*X]},H=Math.hypot(at[0]-j[0],at[1]-j[1]),O=(k,X,nt,it,ht)=>l([tt(-k,.001),tt(H+k,.001),tt(H+k,X),tt(-k,X)],nt,it,{...I,inside:!1,part:"ledge",...ht},{});u.ledge&&O(.06,.055,L-.045,L+.004,{colour:"#eceded"}),u.hood&&O(.13,.07,U+.03,U+.12,{tone:"outer",finish:u.hood})}if(u.kind==="door"){let B=u.hinge?S:v,F=u.hinge?[-D[0],-D[1]]:D,z=[C[0],C[2]],P=(u.open??90)*Math.PI/180,V=A-(u.outside?.001:.006),G=[B[0]+F[0]*5e-4+z[0]*.004,B[1]+F[1]*5e-4+z[1]*.004],q=(Z,J)=>{let j=t.length,at=[F[0]*Math.cos(Z)-z[0]*Math.sin(Z),F[1]*Math.cos(Z)-z[1]*Math.sin(Z)],tt=[F[0]*Math.sin(Z)+z[0]*Math.cos(Z),F[1]*Math.sin(Z)+z[1]*Math.cos(Z)],H=(X,nt)=>[G[0]+at[0]*X+tt[0]*nt,G[1]+at[1]*X+tt[1]*nt],O=L+(u.outside?0:.004),k=U-(u.outside?0:.003);if(x(u.leaf??{handle:{kind:"lever",y:.5,colour:"#b9a25e"}},V,k-O,(X,nt,it)=>{let ht=H(X,nt);return[ht[0],O+it,ht[1]]},[at[0],0,at[1]],[tt[0],0,tt[1]],{...I,layer:J,part:"door",tone:"trim",finish:void 0}),u.outside&&J==="shut")for(let X of t.slice(j))X.n[0]*z[0]+X.n[2]*z[1]>.3&&(X.inside=!1);return[j,t.length]};e.push({id:u.id,name:u.name??"door",level:u.level,shut:q(0,"shut"),open:q(P,"open"),hinge:G,along:F,out:z,width:V,y:[L,U],swing:P,startsShut:!!u.shut,outside:!!u.outside})}}function x(u,g,v,S,T,N,E){let U={...E,finish:u.finish,colour:u.colour},I=(F,z,P,V,G,q)=>o([F,z,P,V],G,{...U,...q}),A=(F,z=0)=>{let P=g*F.x[0],V=g*F.x[1],G=v*F.y[0],q=v*F.y[1],Z=F.arch??0,J=Z?8:1,j=(P+V)/2,at=(V-P)/2,tt=(G+q+Z)/2,H=(q+Z-G)/2,O=(at-z)/at,k=(H-z)/H;return[[P,G],[V,G],...Array.from({length:J+1},(nt,it)=>[V-(V-P)*it/J,q+Z*(1-(2*it/J-1)**2)])].map(([nt,it])=>[j+(nt-j)*O,tt+(it-tt)*k])},D=[...u.lights??[],...u.proud?[]:u.panels??[]],C=[-T[0],0,-T[2]];I(S(0,0,0),S(0,.04,0),S(0,.04,v),S(0,0,v),C,{}),I(S(g,0,0),S(g,.04,0),S(g,.04,v),S(g,0,v),T,{}),I(S(0,0,v),S(g,0,v),S(g,.04,v),S(0,.04,v),[0,1,0],{}),I(S(0,0,0),S(g,0,0),S(g,.04,0),S(0,.04,0),[0,-1,0],{});for(let F of[1,-1]){let X=function(W,ct){o(W.map(_t=>V(_t,ct)),P,{...U,grain:{shift:.19+W[0][0]}})};var B=X;let z=F>0?.04:0,P=[N[0]*F,0,N[2]*F],V=([W,ct],_t=0)=>S(W,z-F*_t,ct),G=[...new Set([0,g,...D.flatMap(W=>[g*W.x[0],g*W.x[1]])])].sort((W,ct)=>W-ct),q=[...new Set([0,v,...D.flatMap(W=>[v*W.y[0],v*W.y[1],v*W.y[1]+(W.arch??0)])])].sort((W,ct)=>W-ct),Z=D.length?Math.min(...D.map(W=>W.x[0]))*g:g,J=D.length?Math.max(...D.map(W=>W.x[1]))*g:g,j=[],at=[];for(let W=0;W+1<q.length;W++)for(let ct=0;ct+1<G.length;ct++){let _t=(G[ct]+G[ct+1])/2,Ct=(q[W]+q[W+1])/2,te=D.filter(Tt=>Ct>v*Tt.y[0]&&Ct<v*Tt.y[1]+(Tt.arch??0)),zt=te.find(Tt=>_t>g*Tt.x[0]&&_t<g*Tt.x[1]);if(zt&&Ct<v*zt.y[1])continue;let Zt=[[G[ct],q[W]],[G[ct+1],q[W]],[G[ct+1],q[W+1]],[G[ct],q[W+1]]];if(zt){let Tt=A(zt).slice(2),fe=Math.floor(Tt.length/2);j.push([...Tt.slice(0,fe+1).reverse(),[G[ct+1],q[W+1]]],[...Tt.slice(fe).reverse(),[G[ct],q[W+1]]])}else(_t<Z||_t>J||te.length?j:at).push(Zt)}let tt=[P[2],0,-P[0]],H=(W,ct)=>{if(!W.length)return;let _t=V([0,0]),Ct=tt[0]*T[0]+tt[2]*T[2];a(_t,tt,[0,1,0],P,W.map(te=>{let zt=te.map(([Zt,Tt])=>[Zt*Ct,Tt]);return ke(zt)>0?zt:zt.reverse()}),{...U,...ct})};H(j,{grain:{}}),H(at,{grain:{across:!0,shift:.37}});let O=(W,ct,_t,Ct,te={})=>W.forEach((zt,Zt)=>{let Tt=(Zt+1)%W.length,fe=[(zt[0]+W[Tt][0])/2,(zt[1]+W[Tt][1])/2],Ve=[(_t[Zt][0]+_t[Tt][0])/2,(_t[Zt][1]+_t[Tt][1])/2],Ae=Ve[0]-fe[0],He=Ve[1]-fe[1],Re=Math.hypot(Ae,He)||1,Ce=(Ct-ct)/Re,Rr=[P[0]*Re+T[0]*Ae*Ce,He*Ce,P[2]*Re+T[2]*Ae*Ce];I(V(zt,ct),V(W[Tt],ct),V(_t[Tt],Ct),V(_t[Zt],Ct),Rr,te)}),k=(W,ct)=>{let _t=A(W,.012);a(V([0,0],.04/2-8e-4),tt,[0,1,0],P,[_t.map(([Ct,te])=>[Ct*(tt[0]*T[0]+tt[2]*T[2]),te])].map(Ct=>ke(Ct)>0?Ct:[...Ct].reverse()),{...E,part:"glass",finish:ct,colour:void 0})};for(let W of u.lights??[])u.proud?(O(A(W,-.034),0,A(W,-.024),-.011),O(A(W,-.024),-.011,A(W,-.008),-.011),O(A(W,-.008),-.011,A(W,.004),.004),O(A(W,.004),.004,A(W,.012),.04/2)):(O(A(W),0,A(W,.012),.009),O(A(W,.012),.009,A(W,.012),.04/2)),k(W,W.glass);for(let W of u.panels??[]){for(let ct=0;ct<(W.mouldings??0);ct++){let _t=ct*.055;O(A(W,_t),0,A(W,_t+.01),-.007),O(A(W,_t+.01),-.007,A(W,_t+.024),0)}u.proud||(O(A(W),0,A(W,.013),.011),W.raised?(O(A(W,.013),.011,A(W,.022),.012),O(A(W,.022),.012,A(W,.05),.004),X(A(W,.05),.004)):X(A(W,.013),.011))}let nt=u.handle,it={...E,part:"handle",colour:nt.colour},ht=g-.052,xt=v*nt.y,Pt=(W,ct,_t,Ct,te,zt)=>{let[Zt,Tt,fe,Ve]=[[W,_t],[ct,_t],[ct,Ct],[W,Ct]].map(Ce=>V(Ce,-zt)),[Ae,He,Re,Mn]=[[W,_t],[ct,_t],[ct,Ct],[W,Ct]].map(Ce=>V(Ce,-te));o([Zt,Tt,fe,Ve],P,it),o([Zt,Tt,He,Ae],[0,-1,0],it),o([Ve,fe,Re,Mn],[0,1,0],it),o([Zt,Ve,Mn,Ae],C,it),o([Tt,fe,Re,He],T,it),te>.002&&o([Ae,He,Re,Mn],[-P[0],0,-P[2]],it)};nt.kind==="lever"?(nt.plate!==!1&&Pt(ht-.02,ht+.02,xt-.075,xt+.075,0,.005),Pt(ht-.011,ht+.011,xt+.014,xt+.036,.004,.042),Pt(ht-.075,ht+.011,xt+.018,xt+.032,.034,.048),Pt(ht-.108,ht-.075,xt+.013,xt+.026,.036,.048)):(Pt(ht-.006,ht+.006,xt-.006,xt+.006,0,.018),Pt(ht-.014,ht+.014,xt-.014,xt+.014,.018,.034)),u.letterbox&&Pt(g/2-.13,g/2+.13,v*u.letterbox-.028,v*u.letterbox+.028,0,.007)}}function M(u,g,v,S,T,N,E){let L=v[0]||v[1]?[v[0],0,v[1]]:[0,1,0],U=(A,D,C)=>[A[0]+L[0]*D*T/2+S[0]*C*N/2,A[1]+L[1]*D*T/2+S[1]*C*N/2,A[2]+L[2]*D*T/2+S[2]*C*N/2],I=[[-1,-1],[1,-1],[1,1],[-1,1]];I.forEach(([A,D],C)=>{let[B,F]=I[(C+1)%4],z=(A+B)/2,P=(D+F)/2;o([U(u,A,D),U(g,A,D),U(g,B,F),U(u,B,F)],[L[0]*z+S[0]*P,L[1]*z+S[1]*P,L[2]*z+S[2]*P],{...E,inside:I[C][1]+I[(C+1)%4][1]<=0})})}let R=[];{let u=r.stairs,g=s("first").floor,v=g/u.risers,S={layer:"ground",room:"hall",part:"stairs",tone:"stair",sure:u.sure,inside:!0,finish:u.tread.finish,in:u.tread.in},[T,N]=u.x,E=u.start-u.straight*u.going,L=t.length,U=[[N,0,u.start]];for(let H=1;H<=u.straight;H++){let O=u.start-(H-1)*u.going,k=O-u.going,X=H*v;R.push({outline:[[T,k],[N,k],[N,O],[T,O]],y:X}),o([[T,X-v,O],[N,X-v,O],[N,X,O],[T,X,O]],[0,0,1],S),o([[T,X,O],[N,X,O],[N,X,k],[T,X,k]],[0,1,0],S),U.push([N,X,O],[N,X,k])}U.push([N,0,E]),o(U,[1,0,0],{...S,tone:"wall",finish:void 0,in:void 0,...u.paint});let I=[N,E],A=N-T,D=E-u.back,C=H=>{let O=H/u.winders*(Math.PI/2),k=Math.tan(O)*A;return k<=D+Bt?[T,E-k]:[N-D/Math.tan(O),u.back]},B=.2;for(let H=0;H<u.winders;H++){let O=C(H),k=C(H+1),X=[I,O];O[0]===T&&k[0]!==T&&X.push([T,u.back]),X.push(k);let nt=(u.straight+1+H)*v;R.push({outline:X,y:nt}),l(X,nt-v-B+.02,nt,S)}let F=(u.straight+u.winders+1)*v-.31,z=N+u.top*u.going,P=[[z,s("ground").ceiling,E],[N,F,E]];for(let H=0;H<u.top;H++){let O=N+H*u.going,k=O+u.going,X=(u.straight+u.winders+1+H)*v;R.push({outline:[[O,u.back],[k,u.back],[k,E],[O,E]],y:X}),o([[O,X-v,u.back],[O,X-v,E],[O,X,E],[O,X,u.back]],[-1,0,0],S),o([[O,X,u.back],[k,X,u.back],[k,X,E],[O,X,E]],[0,1,0],S),P.push([O,X,E],[k,X,E])}o(P,[0,0,1],{...S,tone:"wall",finish:void 0,in:void 0,...u.paint}),o([[N,F,u.soffitFrom],[z,s("ground").ceiling,u.soffitFrom],[z,s("ground").ceiling,E],[N,F,E]],[1,-1,0],{...S,tone:"ceiling",finish:void 0,in:void 0});for(let H of t.slice(L))H.grain={across:!0,shift:(H.o[1]*7.3+H.o[2]*3.1)%1};let V={...S,part:"banister",tone:"trim",finish:u.wood?.finish,colour:u.wood?.colour,in:u.wood?.in},G=t.length,q=r.rooms.find(H=>H.id==="landing").void.z[1],Z=(H,O,k,X)=>l([[H-.045,O-.045],[H+.045,O-.045],[H+.045,O+.045],[H-.045,O+.045]],k,X,V),J={...V,layer:"first"},j=N+.02;Z(j,u.start,0,1.2),Z(j,E,1.58,g+.93-v*2),h([j,1.06,u.start],[j,u.straight*v+.92,E],.055,.06,V),h([j,.1,u.start],[j,u.straight*v+.02,E],.035,.26,V);let at=(u.straight*v-.09)/(u.start-E);for(let H=1;H<u.straight*2;H++){let O=u.start-H*u.going/2,k=(u.start-O)*at;h([j,k+.2,O],[j,k+1,O],.032,.032,V)}l([[z-.045,E-.045],[z+.045,E-.045],[z+.045,E+.045],[z-.045,E+.045]],g-.25,g+.93,J),h([z,g+.7,E],[z,g+.7,q],.06,.06,J),h([z,g+.62,E],[j,g+.58-v*2,E],.05,.06,J),h([z,g+.03,E],[z,g+.03,q],.05,.06,J);let tt=Math.round((q-E)/.115);for(let H=1;H<tt;H++){let O=E+(q-E)*H/tt;h([z,g+.05,O],[z,g+.68,O],.032,.032,J)}for(let H=1;H<4;H++){let O=z+(j-z)*H/4,k=g-(v*2-.02)*(H/4);h([O,k-.12,E],[O,k+.58,E],.032,.032,J)}for(let H of t.slice(G))H.grain={across:H.box[2]-H.box[0]>H.box[3]-H.box[1],shift:Math.abs(H.o[0]*5.7+H.o[2]*11.3)%1}}function b(u,g,v,S,T,N){let E=Math.hypot(g[0]-u[0],g[1]-u[1]),L=[(g[0]-u[0])/E,(g[1]-u[1])/E],U=[-L[1],L[0]],I=T.map(P=>({...P,s:v?[E-P.s[1],E-P.s[0]]:P.s})).sort((P,V)=>P.s[0]-V.s[0]),A=(P,V,G=0)=>[u[0]+L[0]*P-U[0]*G,V,u[1]+L[1]*P-U[1]*G],{y0:D,y1:C}=S,B=[],F=(P,V,G,q,Z,J)=>B.push([[P,G],[V,q],[V,J],[P,Z]]),z=0;for(let P of I){F(z,P.s[0],D,D,C,C),z=P.s[1];let V={...N,finish:P.finish??N.finish,tone:P.tone??N.tone},G=P.rise?8:1,q=P.s[1]-P.s[0],Z=Array.from({length:G+1},(J,j)=>{let at=j/G;return[P.s[0]+q*at,P.y[1]+(P.rise??0)*(1-(2*at-1)**2)]});P.y[0]>D+.001&&F(P.s[0],P.s[1],D,D,P.y[0],P.y[0]);for(let J=0;J<G;J++){let[j,at]=[Z[J],Z[J+1]];F(j[0],at[0],j[1],at[1],C,C),o([A(j[0],j[1]),A(at[0],at[1]),A(at[0],at[1],P.deep),A(j[0],j[1],P.deep)],[0,-1,0],V)}o([A(P.s[0],P.y[0]),A(P.s[1],P.y[0]),A(P.s[1],P.y[0],P.deep),A(P.s[0],P.y[0],P.deep)],[0,1,0],V),o([A(P.s[0],P.y[0]),A(P.s[0],P.y[1]),A(P.s[0],P.y[1],P.deep),A(P.s[0],P.y[0],P.deep)],[L[0],0,L[1]],V),o([A(P.s[1],P.y[0]),A(P.s[1],P.y[1]),A(P.s[1],P.y[1],P.deep),A(P.s[1],P.y[0],P.deep)],[-L[0],0,-L[1]],V),o([A(P.s[0],P.y[0],P.deep),A(P.s[1],P.y[0],P.deep),...Z.reverse().map(([J,j])=>A(J,j,P.deep))],[U[0],0,U[1]],V)}F(z,E,D,D,C,C),a([u[0],0,u[1]],[L[0],0,L[1]],[0,1,0],[U[0],0,U[1]],B,N)}for(let u of r.blocks){let g=u.kind!=="outside",v=u.tone??(u.kind==="built-in"?"trim":"fitting"),S={layer:u.layer,part:u.kind,room:u.id,tone:v,sure:u.sure,inside:g,finish:u.finish,colour:u.colour,lit:u.lit,era:u.era};if(u.roof){let U=Er(u.outline),I=U.reduce((D,C)=>[D[0]+C[0]/U.length,D[1]+C[1]/U.length],[0,0]),A=u.y1+u.roof.rise;U.forEach((D,C)=>{let B=U[(C+1)%U.length],F=z=>[I[0]+(z[0]-I[0])*.14,A,I[1]+(z[1]-I[1])*.14];o([[D[0],u.y1,D[1]],[B[0],u.y1,B[1]],F(B),F(D)],[D[0]+B[0]-2*I[0],1,D[1]+B[1]-2*I[1]],{...S,finish:u.roof.finish})})}let T=Er(u.outline),N=u.hollows??[],E=(U,I)=>Math.hypot(U[0]-I[0],U[1]-I[1])<Bt,L=T.map((U,I)=>{let A=T[(I+1)%T.length];return N.find(D=>E(D.from,U)&&E(D.to,A)||E(D.from,A)&&E(D.to,U))});l(T,u.y0,u.y1,S,{bottom:g&&u.kind!=="structure"&&u.y0<=s(u.layer==="first"?"first":"ground").floor+.01,sides:L.flatMap((U,I)=>U?[I]:[])}),L.forEach((U,I)=>{U&&b(T[I],T[(I+1)%T.length],!E(U.from,T[I]),u,U.in,S)})}for(let u of r.things){if(!u.moves){_(u,u.layer);continue}let g=[t.length,0];_(u,"rest"),g[1]=t.length;let v=[t.length,0];if(_({...u,...u.moves.to},"moved"),v[1]=t.length,g[1]-g[0]!==v[1]-v[0])throw new Error(`${u.id} isn't made of the same pieces once it's moved`);i.push({id:u.id,name:u.moves.name,use:u.moves.use,night:!!u.moves.night,hinge:u.moves.to.yaw===void 0?void 0:u.at,swing:u.moves.to.yaw===void 0?0:(u.moves.to.yaw-u.yaw)*Math.PI/180,seconds:u.moves.seconds??1,era:u.era,layer:u.layer,rest:g,moved:v})}function _(u,g){let v=u.yaw*Math.PI/180,S=Math.cos(v),T=Math.sin(v),N=([E,L,U])=>[E*S+U*T,L,-E*T+U*S];for(let E of wr[u.kind](u))for(let L of E.split?[[E.points[0],E.points[1],E.points[2]],[E.points[0],E.points[2],E.points[3]]]:El(E.points)){let U=t.length;if(o(L.map(I=>{let[A,D,C]=N(I);return[u.at[0]+A,u.y+D,u.at[1]+C]}),N(E.facing),{layer:g,era:u.era,part:"thing",room:u.id,tone:"dark",sure:u.sure,inside:u.layer!=="out",finish:E.finish,colour:E.colour,glow:E.glow,lit:E.lit,grain:E.grain,crop:E.crop},E.split),E.print&&t.length>U){let I=t[U],[A,D,C]=L.slice(0,3).map(V=>{let[G,q,Z]=N(V),J=on([u.at[0]+G,u.y+q,u.at[1]+Z],I.o);return[rn(J,I.u),rn(J,I.v)]}),[B,F,z]=L.slice(0,3).map(V=>E.print[E.points.indexOf(V)]),P=(D[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(D[1]-A[1]);I.print=[0,1].flatMap(V=>{let G=((F[V]-B[V])*(C[1]-A[1])-(z[V]-B[V])*(D[1]-A[1]))/P,q=((z[V]-B[V])*(D[0]-A[0])-(F[V]-B[V])*(C[0]-A[0]))/P;return[G,q,B[V]-G*A[0]-q*A[1]]})}}}for(let u of r.shell)u.run.slice(1).forEach((g,v)=>f(u.run[v],g,u.y0,u.y1,[],{layer:u.level,part:"outside wall",tone:u.tone??"outer",finish:u.finish,sure:"plan",inside:!1}));for(let u of r.pipes)h(u.from,u.to,u.size[0],u.size[1],{layer:u.layer,part:"pipe",tone:"dark",colour:u.colour,sure:"photo",inside:!1},!0);let w=r.roof;for(let u of w.gables)o(u,[0,0,1],{layer:"roof",part:"gable",tone:"outer",finish:w.gableFinish,sure:"photo",inside:!1});for(let u of w.planes){let g={layer:"roof",part:"roof",tone:"roof",sure:"photo",inside:!1};o(u.points,[0,1,0],{...g,finish:w.finish}),o(u.points.map(v=>[v[0],v[1]-w.thickness,v[2]]),[0,-1,0],{...g,tone:"outer"});for(let v of u.edge){let S=u.points[v],T=u.points[(v+1)%u.points.length],N=u.points.reduce((E,L)=>[E[0]+L[0]/u.points.length,0,E[2]+L[2]/u.points.length],[0,0,0]);o([S,T,[T[0],T[1]-w.thickness,T[2]],[S[0],S[1]-w.thickness,S[2]]],[S[0]+T[0]-2*N[0],0,S[2]+T[2]-2*N[2]],{...g,tone:"trim",colour:w.edgeColour})}}for(let u of r.ground.patches){let g=Rl,v={layer:"out",tone:u.tone,sure:"photo",inside:!1,finish:u.finish,era:u.era},S=(E,L)=>{E.length>2&&o(c(E,r.ground.y+u.lift),[0,1,0],{...v,part:L})},T=bn(u.outline),N=ce(ce(T,E=>E[0]-g.x0),E=>g.x1-E[0]);S(ce(ce(N,E=>E[1]-g.z0),E=>g.z1-E[1]),"ground"),S(ce(T,E=>g.x0-E[0]),"far ground"),S(ce(T,E=>E[0]-g.x1),"far ground"),S(ce(N,E=>g.z0-E[1]),"far ground"),S(ce(N,E=>E[1]-g.z1),"far ground")}return{faces:t,steps:R,doors:e,panes:n,movers:i,...Cl(t)}}var Tr=2048;function Al(r){return r.part==="ground"?.09:r.part==="far ground"?20:r.tone==="neighbour"?.2:r.part==="pipe"||r.part==="far ground"?.3:r.layer==="roof"?.12:r.inside?r.part==="floor"||r.part==="wall"?.026:r.part==="handle"||r.part==="glass"?.05:r.part==="thing"?.02:.032:.06}var Rl={x0:-16,x1:22,z0:-20,z1:26};function Cl(r){for(let o of r){let a=Al(o);o.chart[2]=Math.max(2,Math.min(520,Math.ceil((o.box[2]-o.box[0])/a-1e-5))),o.chart[3]=Math.max(2,Math.min(520,Math.ceil((o.box[3]-o.box[1])/a-1e-5)))}let t=r.map((o,a)=>a).sort((o,a)=>r[a].chart[3]-r[o].chart[3]||r[a].chart[2]-r[o].chart[2]||o-a),e=0,n=0,i=0;for(let o of t){let a=r[o].chart,c=a[2]+2,l=a[3]+2;e+c>Tr&&(e=0,n+=i,i=0),a[0]=e+1,a[1]=n+1,e+=c,i=Math.max(i,l)}let s=Math.ceil((n+i)/4)*4;return{atlas:[Tr,s]}}var Ar=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2];function Pl(r,t,e=()=>!0){let n=[],i=[],s=[],o=[],a=[],c=[],l=[];return r.forEach((h,d)=>{if(!e(h))return;let[f,p,m,y]=h.box,[x,M,R,b]=h.chart;for(let _ of h.polys){let w=n.length/3;for(let[u,g]of _){n.push(h.o[0]+h.u[0]*u+h.v[0]*g,h.o[1]+h.u[1]*u+h.v[1]*g,h.o[2]+h.u[2]*u+h.v[2]*g),i.push(...h.n);let v=Ar(h.o,h.u)+u,S=Ar(h.o,h.v)+g,T=h.grain?.shift??0;h.grain?.across?o.push(S+T,v+T*1.7):o.push(v+T,S+T*1.7),h.print?a.push(h.print[0]*u+h.print[1]*g+h.print[2],h.print[3]*u+h.print[4]*g+h.print[5]):a.push((h.crop?.[0]??0)+(u-f)/(m-f)*((h.crop?.[1]??1)-(h.crop?.[0]??0)),(g-p)/(y-p)),s.push((x+(u-f)/(m-f)*R)/t[0],(M+(g-p)/(y-p)*b)/t[1]),l.push(d)}for(let[u,g,v]of On.triangulateShape(_.map(S=>new Qt(S[0],S[1])),[])){let S=ke([_[u],_[g],_[v]]);S>0?c.push(w+u,w+g,w+v):S<0&&c.push(w+u,w+v,w+g)}}}),{position:new Float32Array(n),normal:new Float32Array(i),uv:new Float32Array(s),place:new Float32Array(o),fit:new Float32Array(a),index:new Uint32Array(c),face:new Uint32Array(l)}}var Il=(r,t)=>r.era&&r.era!==t?void 0:{finish:r.in?.[t]?r.in[t].finish:r.finish,colour:r.in?.[t]?r.in[t].colour:r.colour};function Ll(r){let t=2166136261;for(let e of[r.position,r.uv])for(let n=0;n<e.length;n++)t^=Math.round(e[n]*2e4+.2371),t=Math.imul(t,16777619);return(t>>>0).toString(16)}var Dl={wall:"#e9e5dd",ceiling:"#f1eee8",floor:"#cbc5ba",trim:"#f4f2ed",stair:"#d3cdc2",fitting:"#dcd7cd",dark:"#2b2927",outer:"#d9d3c7",roof:"#a9a59d",grass:"#b3b5a2",paving:"#bdb8ae",road:"#a5a29b",neighbour:"#c6c0b5"};function Ul(r,t,e){let n=Math.PI/180,i=-23.44*Math.cos((t+10)/365*2*Math.PI)*n,s=(t-81)/364*2*Math.PI,o=9.87*Math.sin(2*s)-7.53*Math.cos(s)-1.5*Math.sin(s),a=((e-12)*15+r.longitude+o/4)*n,c=r.latitude*n,l=Math.sin(c)*Math.sin(i)+Math.cos(c)*Math.cos(i)*Math.cos(a),h=-Math.cos(i)*Math.sin(a),d=Math.cos(c)*Math.sin(i)-Math.sin(c)*Math.cos(i)*Math.cos(a),f=r.facing*n,p=h*Math.sin(f)+d*Math.cos(f);return[h*Math.sin(f-Math.PI/2)+d*Math.cos(f-Math.PI/2),l,p]}var Nl=[{id:"day",name:"Day",day:80,hours:10.25,lamps:!1,bake:{sun:[13,11.6,9.6],low:[1.25,1.3,1.35],high:[.72,.9,1.2],glow:[0,0,0]},expose:{inside:1.46,floor:.02,settle:.4,outside:.1,lift:.5,curve:1},sky:{zenith:"#3f7ad6",horizon:"#dbe6ef",cloud:"#ffffff",shade:"#b8c7e0",clouds:.55,sun:"#fff3e0",glow:.8,stars:0},glass:{seeIn:.74,bright:1,frostIn:[.78,.83,.86],frostOut:[.26,.3,.31],door:.09}},{id:"golden",name:"Golden hour",day:115,hours:18.25,lamps:!1,bake:{sun:[13.5,6.6,2.2],low:[.72,.56,.46],high:[.25,.33,.55],glow:[2.4,1.15,.42]},expose:{inside:1.3,floor:.012,settle:.12,outside:.165,lift:.3,curve:1},sky:{zenith:"#4a6bb5",horizon:"#f3c998",cloud:"#ffd7a3",shade:"#9e8fb8",clouds:.75,sun:"#ffb35c",glow:1.6,stars:0},glass:{seeIn:.66,bright:.75,frostIn:[.98,.8,.58],frostOut:[.34,.28,.24],door:.16}},{id:"night",name:"Night",day:115,hours:22,moon:[-.5,.75,-.3],lamps:!0,bake:{sun:[.021,.029,.05],low:[.007,.009,.016],high:[.004,.006,.014],glow:[0,0,0]},expose:{inside:1.1,floor:.004,settle:.32,outside:.62,lift:.0015,curve:.62},sky:{zenith:"#02040d",horizon:"#10152c",cloud:"#293357",shade:"#0d1226",clouds:.5,sun:"#9db8ff",glow:.18,stars:1},glass:{seeIn:.1,bright:.03,frostIn:[.045,.055,.1],frostOut:[.86,.66,.42],door:.95}}];var Fl=(r,t,e)=>r.lamps.filter(n=>(t.lamps||n.always)&&(!n.era||n.era===e)).map(n=>[...n.at,n.size,...n.light,...n.facing??[0,0,0]]);export{Nl as TIMES,Dl as TONES,Tl as buildHome,Ll as fingerprint,Vr as house,Fl as lampsAt,Il as madeOf,Ul as sunDirection,Pl as triangles};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
