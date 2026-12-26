var Ei=[.14,.44],Ti=[.56,.86],Ai=r=>({lights:[{x:Ei,y:[.455,.945],glass:r},{x:Ti,y:[.455,.945],glass:r}],panels:[{x:Ei,y:[.1,.405],raised:!0},{x:Ti,y:[.1,.405],raised:!0}]}),kn=r=>{let e=(.72-.075*(r-1))/r;return{panels:[{x:[.14,.86],y:[.635,.945]},...Array.from({length:r},(n,i)=>({x:[.14+i*(e+.075),.14+i*(e+.075)+e],y:[.095,.525]}))]}},Ri=(r,t)=>({proud:!0,lights:[{x:[.27,.73],y:[.5,.79],arch:.05,glass:r},{x:[.27,.73],y:[.17,.33],glass:t}]}),Ci=r=>({proud:!0,lights:[{x:[.15,.85],y:[.46,.93],glass:r}],panels:[{x:[.17,.83],y:[.09,.37],mouldings:3}]});var Pi={size:[1809,1206],heights:{H0:2.579,F1:2.683,H1:2.602,rail1:1.925,eave1:2.373,arch:1.961,door0:1.938,bay_sill:.658,bay_head:2.049,bay_x0:3.317,bay_x1:4.95,din_sill:.7,din_head:2.044,kit_sill:1.019,kit_head:1.993,b2_sill:.653,b2_head:1.961,b2_x0:3.444,b2_x1:5.044,b3_sill:.679,b3_head:1.873,b3_x0:.545,b3_x1:1.567,b1_sill:.743,wr:5.529,b1_head:2.206,R:.183,G:.177,st0:5.112,breastD:5.61,ward1:2.607,lw_z1:4.716,lw_y0:1.754,sw_z0:2.69,sw_y0:2.935,dz0:2.975,dz1:3.736,ax0:2.858,ax1:5.468,kx0:.631,kx1:1.622,b1_x1:4.711,cz0:4.802,cz1:6.078,wz1:1.071,wz2:2.473,hdx0:.891,lens:877.678,nz:3.391,ny:1.595,nx1:1.163,lx:1.313,wcz:2.45,sw_z1:3.346,sw_h:4.072,post0:1.198,topnewel:.969},cameras:{through:{at:[5.081,.91,.444],yaw:147.42,pitch:.76,roll:.08,f:877.3},living:{at:[2.511,.97,4.291],yaw:228.92,pitch:-.55,roll:-.1,f:877.7},dining:{at:[2.751,1.016,3.389],yaw:-45.3,pitch:-.5,roll:-.1,f:878},kitchen:{at:[.706,1.089,1.928],yaw:-36.13,pitch:.12,roll:-.46,f:877.6},bed1:{at:[2.474,3.764,3.513],yaw:-41.96,pitch:.93,roll:-.14,f:877.8},bed2:{at:[2.614,3.663,4.106],yaw:227.49,pitch:-.5,roll:-.25,f:878.1},bed3:{at:[1.944,3.628,5.222],yaw:135.14,pitch:.38,roll:.04,f:877.7},hall:{at:[1.332,.866,5.893],yaw:36.21,pitch:1.07,roll:1.41,f:877.6},landing:{at:[1.548,3.604,4.328],yaw:36.5,pitch:1.28,roll:-.19,f:877.3},front:{at:[.241,1.701,12.706],yaw:-21.64,pitch:7.15,roll:1.98,f:849.9},back:{at:[1.319,1.62,-7.897],yaw:192.05,pitch:.86,roll:-.49,f:848.4}},outside:{gf:-.342,gb:-.343,eave:4.869,apex:6.166,ridge:7.504,rx:3.693,plinth:.12,doorh:1.989,canopy:2.226,cw0:.158,cw1:.631,cws:1.462,cwh:2.03,b1s:.737,b1h:1.877,rx0:3.31,rx1:4.82,b2h:1.835,b3h:1.866,chim:9.073,eo:.348,canz:.323}};var yt=0,Yt=2.59,rt=2.78,vn=rt+2.55,pt=-.34,Et=7.03,oe=7.42,st=.22,vt=2.19,It=2.29,ht=6.08,He=6.06,K=(r,t,e,n)=>[[r,t],[e,t],[e,n],[r,n]],ct={x:.79,start:5.11,going:.19,turn:3.4,back:2.53,edge:1.17},Ht=4.67,xn="#f3e7cb",Wn={colour:"#e0914c",in:{1996:{colour:xn}}},tn={finish:"teal",in:{1996:{finish:"lilies"}}},_r={finish:"lace",in:{1996:{finish:"bouquets"}}},Ce={blue:"#435cc9",lime:"#bde64a",curtain:"#3a51b4"},yr=[{id:"porch",name:"Porch",level:"ground",outline:K(1.16,6.42,vt,oe),skirting:!0},{id:"hall-cupboard",name:"Coat cupboard",level:"ground",outline:K(0,6.42,1.06,oe)},{id:"hall",name:"Hall",level:"ground",skirting:!0,pictureRail:1.98,carpet:"pile",paint:Wn,outline:[[.9,2.86],[vt,2.86],[vt,6.3],[0,6.3],[0,ct.turn],[.9,ct.turn]],ceilingOutline:[[ct.edge,2.86],[vt,2.86],[vt,6.3],[0,6.3],[0,Ht],[ct.edge,Ht]],walls:[{from:[.9,2.86],to:[.98,2.86],y0:yt,y1:2.4},{from:[.98,2.86],to:[ct.edge,2.86],y0:yt,y1:2.58},{from:[ct.edge,2.86],to:[vt,2.86],y0:yt,y1:Yt},{from:[vt,2.86],to:[vt,6.3],y0:yt,y1:Yt},{from:[vt,6.3],to:[0,6.3],y0:yt,y1:Yt},{from:[0,6.3],to:[0,ct.start],y0:yt,y1:Yt},{from:[0,ct.start],to:[0,Ht],y0:yt,y1:Yt,plain:!0},{from:[0,Ht],to:[0,ct.turn],y0:yt,y1:rt,plain:!0},{from:[0,ct.turn],to:[0,ct.back],y0:1.66,y1:rt,plain:!0},{from:[0,ct.back],to:[ct.x,ct.back],y0:1.66,y1:rt,plain:!0},{from:[ct.x,ct.back],to:[.98,ct.back],y0:2.4,y1:rt,plain:!0},{from:[.98,ct.back],to:[ct.edge,ct.back],y0:2.588,y1:rt,plain:!0},{from:[.9,ct.turn],to:[.9,2.86],y0:yt,y1:2.35},{from:[ct.x,ct.turn],to:[.9,ct.turn],y0:yt,y1:2.2},{from:[ct.edge,Ht],to:[0,Ht],y0:Yt,y1:rt},{from:[ct.edge,ct.back],to:[ct.edge,Ht],y0:Yt,y1:rt}]},{id:"kitchen",name:"Kitchen",level:"ground",skirting:!0,outline:[[0,0],[vt,0],[vt,2.75],[.9,2.75],[.9,2.41],[0,2.41]]},{id:"dining",name:"Dining room",level:"ground",skirting:!0,carpet:"sprigs",coving:.1,paint:{colour:xn},coats:[[[ht,0],[ht,1.04]],[[ht,1.04],[5.61,1.04]],[[5.61,1.04],[5.61,2.71]],[[5.61,2.71],[ht,2.71]],[[ht,2.71],[ht,3.75]]].map(([r,t])=>({from:r,to:t,...tn})),outline:[[It,0],[ht,0],[ht,1.04],[5.61,1.04],[5.61,2.71],[ht,2.71],[ht,3.75],[It,3.75]]},{id:"living",name:"Living room",level:"ground",skirting:!0,carpet:"sprigs",coving:.1,paint:{colour:xn},coats:[{from:[ht,3.87],to:[ht,4.8],...tn},{from:[ht,4.8],to:[5.56,4.8],...tn},{from:[5.56,4.8],to:[5.56,6.08],..._r},{from:[5.56,6.08],to:[ht,6.08],...tn},{from:[ht,6.08],to:[ht,Et],...tn}],outline:[[It,3.87],[ht,3.87],[ht,4.8],[5.56,4.8],[5.56,6.08],[ht,6.08],[ht,Et],[It,Et]]},{id:"bay",name:"Living room",level:"ground",skirting:!0,carpet:"sprigs",paint:{colour:xn},ceiling:2.04,sure:"photo",outline:[[3.35,Et],[4.97,Et],[4.5,7.44],[3.82,7.44]]},{id:"landing",name:"Landing",level:"first",skirting:!0,pictureRail:1.92,carpet:"pile",paint:{...Wn,sure:"guess",note:"The same colours as the hall, carried on upstairs. Was it?"},slopes:[{side:"left",line:0}],outline:[[1.29,1.62],[vt,1.62],[vt,Ht],[0,Ht],[0,ct.back],[1.29,ct.back]],floorOutline:[[1.29,1.62],[vt,1.62],[vt,Ht],[ct.edge,Ht],[ct.edge,ct.back],[1.29,ct.back]],void:{x:[0,ct.edge],z:[ct.back,Ht]}},{id:"bathroom",name:"Bathroom",level:"first",outline:K(0,0,vt,1.5),slopes:[{side:"left",line:0},{side:"back",line:0}]},{id:"toilet",name:"Toilet",level:"first",outline:K(0,1.62,1.18,2.41),slopes:[{side:"left",line:0}]},{id:"bedroom-1",name:"Bedroom 1",level:"first",skirting:!0,pictureRail:1.92,paint:{colour:"#b7b9bd"},coats:[{from:[It,0],to:[It,3.75],finish:"ditsy"}],outline:K(It,0,He,3.75),slopes:[{side:"back",line:0}]},{id:"bedroom-2",name:"Bedroom 2",level:"first",skirting:!0,pictureRail:1.92,paint:{colour:Ce.blue,trim:Ce.lime,rail:Ce.blue},slopes:[{side:"front",line:Et}],outline:[[It,3.87],[He,3.87],[He,4.8],[5.56,4.8],[5.56,6.08],[He,6.08],[He,Et],[It,Et]]},{id:"bedroom-3",name:"Bedroom 3",level:"first",skirting:!0,pictureRail:1.92,paint:{colour:"#efa9bb",above:{colour:"#f6f4ef"}},outline:K(0,4.8,vt,oe),slopes:[{side:"left",line:0}],sure:"photo",note:"The plan draws the front flush upstairs and gives 2.27 m deep. The photos show the gable wing steps forward on both floors, so it is 2.62 m here."}],zi="#b08d3e",Ii="#eff1f0",Vn={...Ai("etched"),finish:"pine",handle:{kind:"lever",y:.42,colour:zi}},en=r=>({...kn(r),finish:"pine",handle:{kind:"lever",y:.555,colour:zi}}),xr={...kn(2),finish:"pine",handle:{kind:"knob",y:.5,colour:"#4a3a22"}},Bt=(r,t,e,n,i,s,o)=>({id:r,kind:t,level:e,near:[[n[0],i[0]],[n[1],i[0]]],far:[[n[0],i[1]],[n[1],i[1]]],y:e==="first"?[rt+s[0],rt+s[1]]:s,...o}),he=(r,t,e,n,i,s,o)=>({id:r,kind:t,level:e,near:[[n[0],i[0]],[n[0],i[1]]],far:[[n[1],i[0]],[n[1],i[1]]],y:e==="first"?[rt+s[0],rt+s[1]]:s,...o}),ue=1.98,Hn=[.33,.67],vr=[Bt("front-door","door","ground",[1.27,2.06],[oe,oe+st],[0,2],{sure:"photo",name:"front door",leaf:{...Ri("vine","vineLow"),colour:Ii,letterbox:.425,handle:{kind:"lever",y:.5,colour:"#c9b06a"}},hinge:1,open:88,shut:!0,outside:!0,shutsFrom:"hall"}),Bt("porch-door","door","ground",[1.27,2.06],[6.3,6.42],[0,ue],{sure:"photo",name:"porch door",leaf:Vn,hinge:1,open:88}),Bt("hall-cupboard-door","door","ground",[.18,.93],[6.3,6.42],[0,ue],{sure:"plan",name:"coat cupboard",leaf:xr,hinge:0,open:96,shut:!0}),Bt("hall-cupboard-window","window","ground",[.2,.7],[oe,oe+st],[1.46,2],{sure:"photo",openers:[0],ledge:!0}),he("hall-dining-door","door","ground",[It,vt],[2.96,3.71],[0,ue],{sure:"photo",name:"dining room door",leaf:Vn,hinge:0,open:168,note:"The plan opens this into the hall. In the tour it sits flush on the dining room side, so it opens that way, right back against the wall: it has to, to get past the sofa."}),Bt("kitchen-door","door","ground",[.91,1.65],[2.75,2.86],[0,ue],{sure:"photo",name:"kitchen door",leaf:Vn,hinge:1,open:90}),he("side-door","door","ground",[0,-st],[1.3,2.1],[0,2],{sure:"photo",name:"side door",leaf:{...Ci("rippled"),colour:Ii,handle:{kind:"lever",y:.5,colour:"#c9a95a"}},hinge:0,open:88,shut:!0,outside:!0}),Bt("kitchen-window","window","ground",[.63,1.62],[0,-st],[1.02,1.99],{sure:"photo",uprights:[.5],openers:[0],ledge:!0,hood:"dash"}),Bt("dining-window","window","ground",[3.36,4.94],[0,-st],[.7,2.04],{sure:"photo",uprights:Hn,openers:[1],ledge:!0,hood:"dash"}),Bt("arch","arch","ground",[2.86,5.47],[3.75,3.87],[0,1.96],{sure:"photo",carpet:"sprigs",lining:{finish:"pine"},note:"The plan draws this 2.16 m wide. In the photos it is 2.6 m."}),he("hatch","arch","ground",[It,vt],[.13,.66],[.91,1.22],{sure:"photo",note:"Blocked up in the tour, but its frame is still there on the dining room side."}),Bt("bay","arch","ground",[3.35,4.97],[Et,Et],[0,2.04],{sure:"photo"}),{id:"bay-left",kind:"window",level:"ground",near:[[3.4,7.0736],[3.77,7.3964]],far:[[3.29,7.2797],[3.6694,7.5385]],y:[.66,2],sure:"photo"},{id:"bay-middle",kind:"window",openers:[0],level:"ground",near:[[3.87,7.44],[4.45,7.44]],far:[[3.87,7.6],[4.45,7.6]],y:[.66,2],sure:"photo"},{id:"bay-right",kind:"window",level:"ground",near:[[4.92,7.0736],[4.55,7.3964]],far:[[5.03,7.2797],[4.6506,7.5385]],y:[.66,2],sure:"photo"},Bt("bathroom-door","door","first",[1.39,2.12],[1.5,1.62],[0,ue],{sure:"photo",name:"bathroom door",leaf:en(2),hinge:1,open:88,note:"The plan hangs it from the other side. The photo shows the hinges on the right."}),he("toilet-door","door","first",[1.18,1.29],[1.69,2.33],[0,ue],{sure:"plan",name:"toilet door",leaf:en(2),hinge:0,open:88}),he("bedroom-1-door","door","first",[It,vt],[1.9,2.68],[0,ue],{sure:"plan",name:"Bedroom 1 door",leaf:en(3),hinge:1,open:172}),he("bedroom-2-door","door","first",[It,vt],[3.92,4.66],[0,ue],{sure:"plan",name:"Bedroom 2 door",leaf:en(3),hinge:1,open:92,note:"Straight out into the room: any further and it would hit the bunk beds."}),Bt("bedroom-3-door","door","first",[1.27,2.04],[4.8,Ht],[0,ue],{sure:"plan",name:"Bedroom 3 door",leaf:en(3),hinge:1,open:88}),he("bathroom-window","window","first",[0,-st],[.74,1.28],[1.05,1.98],{sure:"photo",openers:[0],frosted:!0,ledge:!0}),he("toilet-window","window","first",[0,-st],[1.75,2.17],[1.15,1.98],{sure:"photo",openers:[0],frosted:!0,ledge:!0}),he("stair-window","window","first",[0,-st],[2.68,3.34],[.16,1.29],{sure:"photo",openers:[0],ledge:!0,hood:"dash",note:"The plan puts this 65 cm nearer the street. In the photos it is right in the corner, over the turn of the stairs."}),Bt("bedroom-1-window","window","first",[3.36,4.94],[0,-st],[.74,1.95],{sure:"photo",uprights:Hn,openers:[1],ledge:!0}),Bt("bedroom-2-window","window","first",[3.44,5.04],[Et,Et+.21],[.65,1.92],{sure:"photo",uprights:Hn,openers:[1],ledge:!0,lining:{colour:Ce.lime}}),Bt("bedroom-3-window","window","first",[.53,1.57],[oe,oe+st],[.67,1.87],{sure:"photo",openers:[0],ledge:!0,hood:"dash",note:"One big pane in the 2008 street picture. The top opener came later."})],Z=(r,t,e,n,i,s,o,a={})=>({id:r,kind:t,layer:e,outline:n,y0:i,y1:s,sure:o,...a}),br=(r,t,e)=>Array.from({length:10},(n,i)=>[r+Math.cos(i/10*2*Math.PI)*e,t+Math.sin(i/10*2*Math.PI)*e]),pe=[Z("wardrobes","built-in","first",K(5.46,0,He,3.75),rt,rt+2.3,"photo"),Z("bathroom-cupboard","built-in","first",K(1.58,0,vt,.6),rt,rt+2.05,"photo"),Z("boxed-corner","structure","first",K(1.87,6.7,vt,oe),5.09,vn,"guess",{tone:"ceiling"}),Z("worktop-side","fitting","ground",K(0,0,.6,.6),yt,.91,"plan"),Z("worktop-sink","fitting","ground",K(.6,0,1.66,.6),yt,.91,"plan"),Z("worktop-long","fitting","ground",K(1.66,0,vt,2.7),yt,.91,"plan"),Z("cooker","fitting","ground",K(0,.62,.58,1.2),yt,.91,"plan"),Z("bath","fitting","first",K(0,0,1.56,.6),rt,rt+.55,"plan"),Z("basin","fitting","first",K(0,.78,.44,1.36),rt,rt+.85,"plan"),Z("toilet-pan","fitting","first",[[.2,1.86],[.56,1.86],[.66,1.94],[.66,2.12],[.56,2.2],[.2,2.2]],rt,rt+.42,"plan"),Z("toilet-cistern","fitting","first",K(0,1.82,.2,2.24),rt,rt+.85,"plan"),Z("front-surround","fitting","ground",K(5.4,4.77,5.56,6.13),yt,.875,"photo",{finish:"buffstone",hollows:[{from:[5.4,4.77],to:[5.4,6.13],in:[{s:[.13,.31],y:[.36,.56],rise:.03,deep:.1},{s:[.41,.99],y:[.045,.69],rise:.055,deep:.1,finish:"crazy"},{s:[1.09,1.27],y:[.36,.56],rise:.03,deep:.1}]}]}),Z("front-shelf","fitting","ground",K(5.355,4.73,5.56,6.17),.875,.915,"photo",{finish:"buffslab"}),Z("front-hearth","fitting","ground",[[5.4,4.88],[5.13,4.92],[5.13,6.06],[5.4,6.12]],yt,.045,"photo",{finish:"buffslab"}),Z("low-unit","fitting","ground",K(5.42,3.87,ht,4.77),yt,.36,"photo",{finish:"buffstone",hollows:[{from:[5.42,3.87],to:[5.42,4.77],in:[{s:[.32,.67],y:[.05,.345],deep:.36,finish:"buffslab"}]}]}),Z("low-unit-top","fitting","ground",K(5.39,3.87,ht,4.77),.36,.4,"photo",{finish:"buffslab"}),Z("corner-unit","fitting","ground",[[5.47,6.13],[5.2,6.6],[5.14,Et],[ht,Et],[ht,6.08],[5.56,6.08],[5.56,6.13]],yt,.36,"photo",{finish:"buffstone",hollows:[{from:[5.47,6.13],to:[5.2,6.6],in:[{s:[.07,.46],y:[.1,.29],deep:.02,finish:"buffslab"}]}]}),Z("corner-unit-top","fitting","ground",[[5.45,6.13],[5.17,6.59],[5.11,Et],[ht,Et],[ht,6.08],[5.56,6.08],[5.56,6.13]],.36,.4,"photo",{finish:"buffslab"}),Z("back-surround","fitting","ground",K(5.45,1.02,5.61,2.74),yt,.87,"photo",{finish:"buffstone",hollows:[{from:[5.45,1.02],to:[5.45,2.74],in:[{s:[.12,.3],y:[.44,.66],rise:.03,deep:.1},{s:[.41,1.34],y:[.045,.79],deep:.06,finish:"crazy"},{s:[1.42,1.6],y:[.44,.66],rise:.03,deep:.1}]}]}),Z("back-shelf","fitting","ground",K(5.4,.98,5.61,2.79),.87,.91,"photo",{finish:"buffslab"}),Z("back-hearth","fitting","ground",[[5.45,1.2],[5.19,1.25],[5.19,2.5],[5.45,2.55]],yt,.045,"photo",{finish:"crazy"}),Z("cabinet","fitting","ground",K(5.67,3.03,ht,3.73),yt,.78,"photo",{finish:"pine"}),Z("cabinet-top","fitting","ground",K(5.64,3.01,ht,3.75),.78,.8,"photo",{colour:"#4a2a1c"}),Z("dining-lintel","structure","ground",K(3.28,.001,5.02,.035),2.03,2.125,"photo",{finish:"pine"}),Z("dining-sill","structure","ground",K(3.24,.001,5.06,.1),.66,.702,"photo",{finish:"pine"}),Z("bay-sill","structure","ground",[[3.36,7.035],[3.823,7.436],[4.497,7.436],[4.96,7.035],[4.83,7.035],[4.455,7.345],[3.865,7.345],[3.49,7.035]],.628,.662,"photo",{finish:"pine"}),Z("front-step-top","outside","out",K(1.12,7.64,2.41,8.35),pt,-.07,"photo",{finish:"flag",step:!0}),Z("front-step","outside","out",K(.8,7.64,1.12,8.35),pt,-.2,"photo",{finish:"flag",step:!0}),Z("side-step","outside","out",K(-.52,1.25,-st,2.15),pt,-.12,"photo",{finish:"flag",step:!0,note:"There are steps by the wall in the 2008 street picture."}),Z("side-step-low","outside","out",K(-.82,1.25,-.52,2.15),pt,-.23,"photo",{finish:"flag",step:!0}),Z("canopy","outside","out",K(-.12,7.64,2.38,7.96),2.2,2.32,"photo",{colour:"#e9e9e6"}),Z("canopy-lead","outside","out",K(-.15,7.64,2.41,7.99),2.32,2.345,"photo",{colour:"#a7abad"}),...[.02,1.13,2.24].map((r,t)=>Z(`canopy-bracket-${t}`,"outside","out",K(r,7.64,r+.07,7.84),2.06,2.2,"photo",{colour:"#dfe0dc"})),Z("bay-moulding","outside","ground",[[3.06,7.24],[3.7,7.7],[4.62,7.7],[5.26,7.24]],2.24,2.34,"photo",{colour:"#e9e9e6"}),Z("bay-lead","outside","ground",[[3.03,7.24],[3.69,7.72],[4.63,7.72],[5.29,7.24]],2.34,2.365,"photo",{colour:"#a7abad"}),Z("bay-ledge","outside","ground",[[3.1,7.24],[3.71,7.68],[4.61,7.68],[5.22,7.24],[5.0882,7.24],[4.56,7.6],[3.76,7.6],[3.2318,7.24]],.6,.655,"photo",{colour:"#eceded"}),Z("garage-roof","outside","out",K(-4.25,2.95,-1.55,8.06),1.86,1.9,"photo",{colour:"#5b5853"}),Z("garage-door","outside","out",K(-3.92,8,-1.88,8.03),pt,1.62,"photo",{finish:"ribbed"}),...[-4.17,-1.88].map((r,t)=>Z(`garage-post-${t}`,"outside","out",K(r,8,r+.25,8.05),pt,1.62,"photo",{colour:"#5a2f2c"})),Z("garage-board","outside","out",K(-4.25,8,-1.55,8.09),1.62,1.95,"photo",{colour:"#5a2f2c"}),Z("garage","outside","out",K(-4.15,3,-1.65,8),pt,1.86,"photo",{finish:"dash",note:"Position from the aerial photo. There in 2001 too."}),Z("chimney","outside","roof",K(5.93,3.1,6.63,3.92),7.2,9,"photo",{finish:"dash"}),Z("chimney-cap","outside","roof",K(5.87,3.04,6.69,3.98),9,9.08,"photo",{finish:"dressing"}),...[3.28,3.56].flatMap((r,t)=>[6.1,6.36].map((e,n)=>Z(`chimney-pot-${t}${n}`,"outside","roof",br(e,r,.1),9.08,9.42,"photo",{colour:"#a5583f"}))),Z("kitchen-chimney","outside","roof",K(.15,.5,.6,1.05),5.34,6.45,"photo",{finish:"dash"}),Z("kitchen-chimney-cap","outside","roof",K(.08,.43,.67,1.12),6.45,6.53,"photo",{finish:"dressing"})],_n=(r,t,e,n,i,s={})=>t.slice(1).map((o,a)=>{let c=t[a],l=Math.hypot(o[0]-c[0],o[1]-c[1]),u=-(o[1]-c[1])/l*(e/2),f=(o[0]-c[0])/l*(e/2);return Z(`${r}-${a+1}`,"outside","out",[[c[0]-u,c[1]-f],[o[0]-u,o[1]-f],[o[0]+u,o[1]+f],[c[0]+u,c[1]+f]],pt,pt+n,i,s)});pe.push(..._n("garden-wall",[[-4.2,2.9],[-3.4,0],[-2,-3.3],[-.5,-7.5],[.5,-10.8]],.22,1.1,"photo",{finish:"walling"}),..._n("garden-fence",[[6.3,-.24],[5.75,-2],[5.35,-5],[4.95,-8],[4.8,-10.8]],.06,1.7,"photo",{finish:"fence",era:"2000"}),Z("gatepost-house","outside","out",K(-.32,7.53,-.235,7.61),pt,pt+1.3,"photo",{finish:"darkwood"}),Z("gatepost-garage","outside","out",K(-1.645,7.53,-1.565,7.61),pt,pt+1.3,"photo",{finish:"darkwood"}),Z("kerb-left","outside","out",K(-24,16.28,-5.6,16.4),pt,pt+.07,"photo",{finish:"flag",soft:!0}),Z("kerb-right","outside","out",K(-.7,16.28,24,16.4),pt,pt+.07,"photo",{finish:"flag",soft:!0}),..._n("front-hedge",[[-.6,12.9],[5.9,12.9],[6.3,7.4]],.6,.95,"photo",{finish:"hedge"}),..._n("drive-hedge",[[-4.9,8],[-5.8,13]],.7,1.1,"photo",{finish:"hedge"}));var Li=(r,t,e,n={})=>t.slice(1).map((i,s)=>{let o=t[s],a=Math.hypot(i[0]-o[0],i[1]-o[1]);return{id:`${r}-${s+1}`,kind:"picket-fence",layer:"out",at:[(o[0]+i[0])/2,(o[1]+i[1])/2],y:pt,yaw:Math.atan2(o[1]-i[1],i[0]-o[0])*180/Math.PI,size:[a,e],sure:"photo",solid:[a/2,.05,.03,e],...n}}),Di=r=>{let t=[r,[-2,-3.3],[-.5,-7.5],[.5,-10.74]];return[...t.map(([e,n])=>[e+.12,n]),...t.reverse().map(([e,n])=>[e+1.12,n])]},_e=r=>[2*(ht+.2)-r[0],r[1]],sn=[[-st,-st],[ht+.2,-st],[ht+.2,7.24],[2.41,7.24],[2.41,7.64],[-st,7.64]],Mr=sn.map(_e);pe.push(Z("next-door","outside","out",Mr,pt,4.95,"photo",{finish:"dash"}),Z("other-side","outside","out",[[-6.4,1.4],[-4.6,-2.9],[-3.1,-7.4],[-8.6,-10.6],[-12.6,-1.4]],pt,3.9,"guess",{finish:"dash",roof:{rise:2.7,finish:"tiles"}}));var Ui=(r,t,e,n)=>Array.from({length:16},(i,s)=>{let o=-.04+s*.312,a=s%2?.2:.29,c=Math.min(4.9,o+.312),l=Z(`${r}-${s}`,"outside",s<9?"ground":"first",e>0?K(t,7.64,t+a,7.652):K(t-a,7.64,t,7.652),o,c,"photo",{finish:"dressing"});return n?[l,Z(`${r}-side-${s}`,"outside",s<9?"ground":"first",K(t-.012,7.652-(.49-a),t,7.652),o,c,"photo",{finish:"dressing"})]:[l]}).flat(),ki=[...Ui("corner-left",-st,1,!0),...Ui("corner-right",2.41,-1,!1),Z("kneeler-left","outside","first",K(-.42,7.64,.2,7.7),4.62,4.9,"photo",{finish:"dressing"}),Z("kneeler-right","outside","first",K(1.99,7.64,2.62,7.7),4.62,4.9,"photo",{finish:"dressing"})];pe.push(...ki);var Sr=r=>({...r,id:`${r.id}-next`,layer:"out",outline:r.outline.map(_e)});pe.push(...[...ki,...pe.filter(r=>/^(canopy|bay-)/.test(r.id))].filter(r=>!r.id.includes("-side-")).map(Sr));var Ve=(r,t,e,n,i,s,o,a,c="#39434a")=>{let[l,u]=[_e([e,0])[0],_e([t,0])[0]],f=(u-l)/a,d=(M,R)=>o>0?[s+M,s+R]:[s-R,s-M],[p,m]=d(.001,.025),[x,v]=d(.02,.028);return[Z(`${r}-frame`,"outside","out",K(l,p,u,m),n,i,"photo",{colour:"#eef0ef"}),...Array.from({length:a},(M,R)=>Z(`${r}-glass-${R}`,"outside","out",K(l+R*f+.06,x,l+(R+1)*f-.06,v),n+.07,i-.07,"photo",{colour:c})),Z(`${r}-ledge`,"outside","out",K(l-.05,d(0,.06)[0],u+.05,d(0,.06)[1]),n-.05,n,"photo",{colour:"#eceded"})]};pe.push(...Ve("next-bed-2",3.44,5.04,rt+.65,rt+1.92,7.24,1,3),...Ve("next-bed-3",.53,1.57,rt+.67,rt+1.87,7.64,1,1),...Ve("next-door-door",1.27,2.06,0,2,7.64,1,1,"#e4e6e5"),...Ve("next-bed-1",3.36,4.94,rt+.74,rt+1.95,-st,-1,3),...Ve("next-dining",3.36,4.94,.7,2.04,-st,-1,3),...Ve("next-kitchen",.63,1.62,1.02,1.99,-st,-1,2),Z("next-bay-stone","outside","out",[[3.2318,7.24],[3.76,7.6],[4.56,7.6],[5.0882,7.24]].map(_e),pt,.6,"photo",{finish:"walling"}),Z("next-bay","outside","out",[[3.2318,7.24],[3.76,7.6],[4.56,7.6],[5.0882,7.24]].map(_e),.6,2.24,"photo",{colour:"#eef0ef"}),...[[[3.2318,7.24],[3.76,7.6]],[[4.56,7.6],[5.0882,7.24]]].map(([r,t],e)=>{let n=[t[0]-r[0],t[1]-r[1]],i=Math.hypot(n[0],n[1]),s=[-n[1]/i,n[0]/i],o=(a,c)=>[r[0]+n[0]*a+s[0]*c,r[1]+n[1]*a+s[1]*c];return Z(`next-bay-glass-${e}`,"outside","out",[o(.2,0),o(.84,0),o(.84,.006),o(.2,.006)].map(_e),.74,1.94,"photo",{colour:"#39434a"})}),Z("next-bay-glass","outside","out",[[3.86,7.6],[4.46,7.6],[4.46,7.606],[3.86,7.606]].map(_e),.74,1.94,"photo",{colour:"#39434a"}),...[[-.234,6.9,4.45],[-.234,6.9,2.15],[-.234,.5,4.5],[-.234,1.55,4.62]].map(([r,t,e],n)=>Z(`air-brick-${n}`,"outside",n===1?"ground":"first",K(r,t,-st,t+.22),e,e+.2,"photo",{colour:"#b9b4a8"})));var te=4.85,Vi=.72,Xn=.35,bt=-st-Xn,zt=-st-Xn,ye=7.24+Xn,Ae=7.74,Gt=(zt+ye)/2,Zt=r=>te+r*Vi,Mt=1.095,rn=2.76,At=(r,t,e)=>[r,e,t],$t=ht+.2,fe=bt+(Gt-zt),ee=Zt(Gt-zt),Re=ye-(Mt-bt),Ni=[{points:[At(bt,zt,te),At($t,zt,te),At($t,Gt,ee),At(fe,Gt,ee)],edge:[0],own:!0},{points:[At(bt,zt,te),At(fe,Gt,ee),At(Mt,Re,Zt(Mt-bt)),At(Mt,Ae,Zt(Mt-bt)),At(bt,Ae,te)],edge:[3,4],own:!0},{points:[At(Mt,Re,Zt(Mt-bt)),At(rn,ye,te),At(rn,Ae,te),At(Mt,Ae,Zt(Mt-bt))],edge:[1,2],own:!0},{points:[At(fe,Gt,ee),At($t,Gt,ee),At($t,ye,te),At(rn,ye,te),At(Mt,Re,Zt(Mt-bt))],edge:[2],own:!0}],Fi=[At(-st,7.64,4.95),At(2.41,7.64,4.95),At(Mt,7.64,4.95+1.315*Vi)],Oi=r=>[2*$t-r[0],r[1],r[2]],yn=Pi.cameras,jt=(r,t)=>({id:r,name:t,at:yn[r].at,yaw:yn[r].yaw,pitch:yn[r].pitch,fov:2*Math.atan(603/yn[r].f)*180/Math.PI}),Bi=[[3.2318,7.24],[3.76,7.6],[4.56,7.6],[5.0882,7.24]],nn="#33322f",wr="#8d6353",de=2*$t,Hi=[...[[[bt-.05,4.8,zt],[bt-.05,4.8,Ae-.1]],[[bt,4.8,zt-.05],[de-bt,4.8,zt-.05]],[[rn,4.8,ye+.05],[de-rn,4.8,ye+.05]]].map(([r,t])=>({from:r,to:t,size:[.11,.08],colour:nn,layer:"roof"})),{from:[-.29,pt,2.44],to:[-.29,4.75,2.44],size:[.1,.1],colour:nn,layer:"out"},{from:[-.29,5,2.44],to:[-.29,5.75,2.44],size:[.09,.09],colour:nn,layer:"roof"},{from:[.3,pt,-.28],to:[.3,4.75,-.28],size:[.07,.07],colour:nn,layer:"out"},{from:[6.2,pt,7.29],to:[6.2,4.75,7.29],size:[.07,.07],colour:nn,layer:"out"},...[[[fe,ee,Gt],[de-fe,ee,Gt]],[[bt,te,zt],[fe,ee,Gt]],[[Mt,Zt(Mt-bt),Re],[fe,ee,Gt]],[[de-bt,te,zt],[de-fe,ee,Gt]],[[de-Mt,Zt(Mt-bt),Re],[de-fe,ee,Gt]],[[Mt,Zt(Mt-bt),Ae],[Mt,Zt(Mt-bt),Re]],[[de-Mt,Zt(Mt-bt),Ae],[de-Mt,Zt(Mt-bt),Re]]].map(([r,t])=>({from:r,to:t,size:[.17,.07],colour:wr,layer:"roof"})),...Array.from({length:18},(r,t)=>({from:[bt+.02,4.72,zt+.35+t*.44],to:[-st,4.92,zt+.35+t*.44],size:[.05,.1],colour:"#6b645a",layer:"roof"})),...Array.from({length:14},(r,t)=>({from:[bt+.45+t*.44,4.72,zt+.02],to:[bt+.45+t*.44,4.92,-st],size:[.05,.1],colour:"#6b645a",layer:"roof"})),...Array.from({length:8},(r,t)=>({from:[2.95+t*.44,4.72,ye-.02],to:[2.95+t*.44,4.92,7.24],size:[.05,.1],colour:"#6b645a",layer:"roof"}))],Gi=[["porch",1.66,6.92,!1,.45],["hall",1.5,4.5,!1,.85],["kitchen",1.15,1.4,!1,1],["dining",3.95,1.87,!1,1.1],["living",3.95,5.45,!1,1.1],["landing",1.75,3.1,!0,.8],["bathroom",1,.95,!0,.7],["toilet",.66,2.02,!0,.4],["bedroom-1",3.85,1.87,!0,1],["bedroom-2",3.95,5.4,!0,1],["bedroom-3",1.1,6.05,!0,.8]],Gn=[1.18,.74,.37],Pt=[-6.7,15.75],Er=Gi.map(([r,t,e,n],i)=>({id:`light-${r}`,kind:r==="living"||r==="dining"?"chandelier":"pendant",layer:n?"first":"ground",at:[t,e],y:n?vn:Yt,yaw:0,sure:r==="living"||r==="dining"?"photo":"guess",note:i?void 0:"Plain shades, except in the living and dining rooms. What were they really?"})),Tr=[...Gi.map(([r,t,e,n,i])=>({id:r,at:[t,(n?vn:Yt)-.36,e],size:.12,light:[Gn[0]*i,Gn[1]*i,Gn[2]*i]})),{id:"sofa-lamp",at:[2.43,1.5,6.89],size:.05,light:[.34,.2,.09]},{id:"mantel-lamp",at:[5.46,1.2,5.99],size:.05,light:[.26,.15,.065]},{id:"fire",at:[5.24,.3,1.895],size:.1,light:[.42,.13,.03],facing:[-1,0,0],always:!0},{id:"monitor",at:[5.52,1.03,.505],size:.1,light:[.045,.085,.08],facing:[-1,0,0],always:!0,era:"2000"},{id:"street",at:[Pt[0]+.55,4.62,Pt[1]-.55],size:.15,light:[11,5.2,1]}];Hi.push({from:[Pt[0],pt,Pt[1]],to:[Pt[0],4.7,Pt[1]],size:[.11,.11],colour:"#6d716f",layer:"out"},{from:[Pt[0],4.7,Pt[1]],to:[Pt[0]+.4,4.86,Pt[1]-.4],size:[.07,.07],colour:"#6d716f",layer:"out"});pe.push(Z("street-lamp","outside","out",[[Pt[0]+.3,Pt[1]-.45],[Pt[0]+.45,Pt[1]-.3],[Pt[0]+.85,Pt[1]-.7],[Pt[0]+.7,Pt[1]-.85]],4.74,4.88,"guess",{colour:"#8a8d88",lit:["#ff9a3a",.95],soft:!0,note:"There is one near the drive in an old street picture. Exactly where?"}));for(let r of pe)/^next-(bay-glass|bed-3-glass)/.test(r.id)&&(r.lit=["#f0b264",.62]);var Ar={id:"bull-royd-avenue",name:"Bull Royd Avenue",place:{latitude:53.8,longitude:-1.8,facing:108.8},levels:[{id:"ground",name:"Downstairs",floor:yt,ceiling:Yt},{id:"first",name:"Upstairs",floor:rt,ceiling:vn}],rooms:yr,openings:vr,blocks:pe,stairs:{carpet:"pile",paint:Wn,risers:15,going:ct.going,start:ct.start,x:[0,ct.x],straight:9,back:ct.back,winders:3,top:2,soffitFrom:2.86,sure:"photo",note:"15 rises of 18.5 cm: nine straight, three round the corner, two more, then the landing."},lamps:Tr,things:[...Er,{id:"television",kind:"tv-1990s",layer:"ground",era:"2000",at:[5.445,6.49],y:.4,yaw:-122,size:[1.27,0],sure:"photo"},{id:"old-television",kind:"tv-1980s",layer:"ground",era:"1996",at:[5.445,6.49],y:.4,yaw:-122,size:[1,0],sure:"photo"},{id:"fire",kind:"gas-fire",layer:"ground",at:[5.51,1.895],y:.045,yaw:-90,sure:"photo"},{id:"sofa",kind:"settee",layer:"ground",at:[2.77,5.4],y:0,yaw:90,count:3,sure:"photo",solid:[1.06,.41,.43,.62]},{id:"armchair",kind:"settee",layer:"ground",at:[4.17,6.64],y:0,yaw:143,count:1,colour:"#8fa6a3",sure:"photo",solid:[.49,.41,.43,.62]},{id:"mirror",kind:"mirror",layer:"ground",at:[5.56,5.44],y:.99,yaw:-90,size:[1.12,.9],finish:"chestnut",sure:"photo"},{id:"speaker",kind:"speaker",layer:"ground",at:[5.74,4.02],y:.4,yaw:-92,count:0,sure:"photo"},{id:"hi-fi",kind:"hi-fi",layer:"ground",at:[5.72,4.365],y:.4,yaw:-90,sure:"photo"},{id:"cd-tower",kind:"cd-tower",layer:"ground",at:[5.63,4.67],y:.4,yaw:-90,sure:"photo"},{id:"videos",kind:"videos",layer:"ground",at:[5.5,4.365],y:.052,yaw:-90,sure:"photo"},{id:"mantel-lamp",kind:"lamp",layer:"ground",at:[5.46,5.99],y:.915,yaw:0,size:[.95,0],sure:"photo"},{id:"fireplace-plant",kind:"spider-plant",layer:"ground",at:[5.3,5.5],y:.045,yaw:0,sure:"photo"},{id:"clock",kind:"clock",layer:"ground",at:[5.64,Et],y:1.86,yaw:180,sure:"photo"},{id:"shelf-by-tv",kind:"corner-shelf",layer:"ground",at:[ht,Et],y:1.24,yaw:180,size:[.34,0],sure:"photo"},{id:"shelf-plant",kind:"pot-plant",layer:"ground",at:[5.95,6.9],y:1.262,yaw:0,sure:"photo"},{id:"shelf-by-sofa",kind:"corner-shelf",layer:"ground",at:[It,Et],y:1.16,yaw:90,size:[.38,0],sure:"photo"},{id:"sofa-lamp",kind:"lamp",layer:"ground",at:[2.43,6.89],y:1.182,yaw:0,size:[1.05,0],colour:"#e3d2b0",sure:"photo"},{id:"shelf-by-arch",kind:"corner-shelf",layer:"ground",at:[ht,3.87],y:1.12,yaw:-90,size:[.3,0],sure:"photo"},{id:"umbrella-plant",kind:"umbrella-plant",layer:"ground",at:[2.72,6.76],y:0,yaw:0,size:[0,1.3],sure:"photo"},{id:"bay-pole",kind:"curtain-pole",layer:"ground",at:[4.16,Et],y:2.2,yaw:180,size:[2.3,.44],sure:"photo"},{id:"bay-curtain-left",kind:"curtain",layer:"ground",at:[3.21,6.955],y:2.175,yaw:180,size:[.4,1.76],draw:-1,sure:"photo",moves:{name:"bay-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.76],tuck:[-1.09,.33,.35,.05]},night:!0,seconds:2.4}},{id:"bay-curtain-right",kind:"curtain",layer:"ground",at:[5.11,6.955],y:2.175,yaw:180,size:[.4,1.76],draw:1,sure:"photo",moves:{name:"bay-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.76],tuck:[.81,.33,.35,.05]},night:!0,seconds:2.4}},{id:"hanging-plant-left",kind:"hanging-plant",layer:"ground",at:[2.98,6.9],y:Yt,yaw:0,size:[0,.95],sure:"photo"},{id:"hanging-plant-right",kind:"hanging-plant",layer:"ground",at:[5.36,6.9],y:Yt,yaw:0,size:[0,.95],sure:"photo"},{id:"sofa-radiator",kind:"radiator",layer:"ground",at:[It,5.4],y:0,yaw:90,size:[1.3,.5],sure:"photo"},{id:"bay-radiator",kind:"radiator",layer:"ground",at:[4.16,7.44],y:0,yaw:180,size:[.58,.44],sure:"photo"},{id:"panel",kind:"framed",layer:"ground",at:[5.61,1.875],y:1.08,yaw:-90,era:"2000",size:[1.42,1.16],colour:"#eadfc6",finish:"lace",sure:"photo"},{id:"panel-navy",kind:"framed",layer:"ground",at:[5.61,1.875],y:1.08,yaw:-90,era:"1996",size:[1.42,1.16],colour:"#eadfc6",finish:"bouquets",sure:"photo"},{id:"back-sofa",kind:"settee",layer:"ground",at:[4.12,2.76],y:0,yaw:0,count:3,finish:"throw",colour:"#2f7455",sure:"photo",solid:[1.06,.41,.43,.62]},{id:"table",kind:"trestle-table",layer:"ground",at:[3.13,1],y:0,yaw:0,size:[.78,1.34],sure:"photo",solid:[.39,.67,.67,.75]},...[[2.62,.68,91],[2.61,1.3,88],[3.65,.69,-88],[3.66,1.31,-93]].map(([r,t,e],n)=>({id:`dining-chair-${n+1}`,kind:"spindle-chair",layer:"ground",at:[r,t],y:0,yaw:e,sure:"photo",solid:[.21,.2,.2,.45]})),{id:"cabinet-front",kind:"cabinet-front",layer:"ground",at:[5.67,3.38],y:0,yaw:-90,size:[.7,.78],sure:"photo"},{id:"bookshelves",kind:"bookshelf",layer:"ground",at:[ht,3.385],y:1.02,yaw:-90,size:[.7,1.38],count:5,sure:"photo"},{id:"vase",kind:"vase-of-lilies",layer:"ground",at:[5.5,1.5],y:.91,yaw:0,sure:"photo"},{id:"candlestick",kind:"candlestick",layer:"ground",at:[5.49,2.5],y:.91,yaw:0,sure:"photo"},{id:"dining-pole",kind:"curtain-pole",layer:"ground",at:[4.15,0],y:2.24,yaw:0,size:[2.3,.44],sure:"photo"},{id:"dining-curtain-left",kind:"curtain",layer:"ground",at:[3.2,.075],y:2.215,yaw:0,size:[.4,1.9],draw:1,tuck:[0,4,-.1,.85],sure:"photo",moves:{name:"dining-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.9],tuck:[.4,4,-.1,.85]},night:!0,seconds:2.4}},{id:"dining-curtain-right",kind:"curtain",layer:"ground",at:[5.1,.075],y:2.215,yaw:0,size:[.4,1.9],draw:-1,tuck:[0,4,-.1,.85],sure:"photo",moves:{name:"dining-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1.17,1.9],tuck:[-.4,4,-.1,.85]},night:!0,seconds:2.4}},{id:"dining-radiator",kind:"radiator",layer:"ground",at:[4.15,0],y:0,yaw:0,size:[1.3,.42],sure:"guess"},{id:"computer-desk",kind:"computer-desk",layer:"ground",era:"2000",at:[ht,.505],y:0,yaw:-90,sure:"photo",solid:[.47,0,.56,1.25]},{id:"keyboard-shelf",kind:"keyboard-shelf",layer:"ground",era:"2000",at:[ht,.505],y:0,yaw:-90,sure:"photo",moves:{name:"keyboard",to:{at:[ht-.3,.505]},seconds:.7}},{id:"desk-chair",kind:"desk-chair",layer:"ground",era:"2000",at:[5.02,.62],y:0,yaw:74,sure:"guess",note:"A simple desk chair. What colour was it?",solid:[.2,.2,.2,.5]},{id:"hall-picture",kind:"framed",layer:"ground",at:[vt,4.72],y:1.17,yaw:-90,size:[.82,.62],colour:"#4a3322",finish:"moor",sure:"photo"},{id:"coats-left",kind:"coat-hooks",layer:"ground",at:[0,6.95],y:1.62,yaw:90,size:[.9,0],count:0,sure:"photo"},{id:"coats-right",kind:"coat-hooks",layer:"ground",at:[1.06,6.95],y:1.62,yaw:-90,size:[.9,0],count:1,sure:"photo"},{id:"double-bed",kind:"double-bed",layer:"first",at:[It+.02,.93],y:rt,yaw:90,sure:"photo",solid:[.73,0,2.03,.6]},{id:"wardrobe-doors",kind:"wardrobe-fronts",layer:"first",at:[5.46,1.875],y:rt,yaw:-90,size:[3.75,2.3],count:3,sure:"guess",note:"Three fitted wardrobes, white with panelled doors. What were they really like?"},...Li("fence-bottom",[[1.63,-10.8],[4.8,-10.8]],.95),...Li("fence-side",[[6.3,-.24],[5.75,-2],[5.35,-5],[4.95,-8],[4.8,-10.8]],.95,{era:"1996"}),{id:"garden-gate",kind:"picket-gate",layer:"out",at:[.68,-10.8],y:pt,yaw:0,size:[.87,.95],sure:"photo",solid:[.435,0,0,.95],moves:{name:"garden-gate",use:["Open the gate","Close the gate"],to:{yaw:-86},seconds:.9}},{id:"side-gate",kind:"picket-gate",layer:"out",at:[-.33,7.57],y:pt,yaw:180,size:[1.22,1.25],sure:"photo",note:"The gate between the garage and the house. The same dark wood is a guess.",solid:[.61,0,0,1.25],moves:{name:"side-gate",use:["Open the side gate","Close the side gate"],to:{yaw:94},seconds:.9}},...[[2,.85,.75],[2.62,.7,.95],[3.2,.9,.8],[3.88,.95,1],[4.45,.6,.7]].map(([r,t,e],n)=>({id:`bush-${n+1}`,kind:"bush",layer:"out",at:[r,-10.3+n%2*.08],y:pt,yaw:n*70,size:[t,e],sure:"photo",solid:[t*.36,t*.32,t*.32,e]})),...[["1996","#efece4"],["2000",Ce.lime]].map(([r,t])=>({id:`alcove-wardrobe-${r}`,kind:"wardrobe-fronts",layer:"first",era:r,at:[5.575,4.335],y:rt,yaw:-90,size:[.93,2.55],count:1,colour:t,sure:"photo",solid:[.465,.48,.02,2.3]})),{id:"bed-by-wardrobe",kind:"single-bed",layer:"first",era:"1996",at:[5.51,4.335],y:rt,yaw:-90,size:[.88,1.9],colour:"#a63a3a",sure:"photo",solid:[.44,0,1.9,.6]},{id:"bed-by-window",kind:"single-bed",layer:"first",era:"1996",at:[6.04,6.52],y:rt,yaw:-90,size:[.84,1.9],colour:"#35609e",sure:"photo",solid:[.42,0,1.9,.6]},{id:"bunk-beds",kind:"bunk-bed",layer:"first",era:"2000",at:[It+.005,5.965],y:rt,yaw:90,size:[1.98,.92],colour:"#33488f",sure:"photo",note:"Black metal, against the wall with the door. What were the covers like?",solid:[.99,0,.98,1.7]},{id:"bedroom-2-rail",kind:"curtain-rail",layer:"first",at:[4.24,Et],y:rt+2.05,yaw:180,size:[2,.1],sure:"photo"},...[[3.45,-1],[5.03,1]].map(([r,t],e)=>({id:`bedroom-2-curtain-${e?"right":"left"}`,kind:"curtain",layer:"first",at:[r,Et-.105],y:rt+2.035,yaw:180,size:[.36,1.42],draw:t,colour:Ce.curtain,sure:"photo",moves:{name:"bedroom-2-curtains",use:["Draw the curtains","Open the curtains"],to:{size:[1,1.42]},night:!0,seconds:2.2}})),{id:"bedroom-2-radiator",kind:"radiator",layer:"first",at:[4.18,Et],y:rt,yaw:180,size:[1.4,.46],colour:Ce.lime,sure:"photo"}],finishes:{dash:{file:"pebbledash.webp",size:[1.2,1.2],average:"#9a9084"},walling:{file:"walling.webp",size:[1.32,.88],average:"#8b7e6a"},dressing:{file:"dressing.webp",size:[.9,.9],average:"#9e937a"},flag:{file:"drive.webp",size:[1.1,1.1],average:"#868179"},tiles:{file:"rooftiles.webp",size:[1.8,1.5],average:"#7a6965"},drive:{file:"drive.webp",size:[1.5,1.5],average:"#868179"},tarmac:{file:"tarmac.webp",size:[1.5,1.5],average:"#545455"},darkwood:{file:"darkwood.webp",size:[.5,.9],average:"#674b39"},gravel:{file:"gravel.webp",size:[.75,.75],average:"#847b6c"},patio:{file:"patio.webp",size:[.9,.9],average:"#9d9587"},lawn:{file:"lawn.webp",size:[1.6,1.6],average:"#5b6932"},hedge:{file:"hedge.webp",size:[1.1,1.1],average:"#4a5828"},fence:{file:"fence.webp",size:[.9,.9],average:"#8b7e70"},ribbed:{file:"ribbed.webp",size:[.72,.72],average:"#d7d9d9"},pine:{file:"pine.webp",size:[.62,.95],average:"#ba8846"},etched:{file:"glass-etched.webp",size:[1,1],average:"#e0e6e4",fit:!0,glass:!0},vine:{file:"glass-vine.webp",size:[1,1],average:"#c8d0c4",fit:!0,glass:!0},vineLow:{file:"glass-vine-low.webp",size:[1,1],average:"#c8d0c4",fit:!0,glass:!0},rippled:{file:"glass-rippled.webp",size:[1,1],average:"#e0e6e6",fit:!0,glass:!0},ditsy:{file:"ditsy.webp",size:[.26,.26],average:"#f2ede7"},pile:{file:"pile.webp",size:[.6,.6],average:"#d8cab3"},crazy:{file:"crazypaving.webp",size:[1.25,1.25],average:"#7f6e61"},chestnut:{file:"chestnut.webp",size:[.4,.4],average:"#4b2a1b"},buffstone:{file:"buffstone.webp",size:[1.32,.88],average:"#b29669"},buffslab:{file:"buffslab.webp",size:[.7,.7],average:"#b79d73"},sprigs:{file:"sprigs.webp",size:[.8,.8],average:"#292f3b"},teal:{file:"teal.webp",size:[.52,.52],average:"#708f93"},moor:{file:"moor.webp",size:[1,1],average:"#8a8574",fit:!0},lilies:{file:"lilies.webp",size:[.52,.52],average:"#3c3f4b"},bouquets:{file:"bouquets.webp",size:[.52,.52],average:"#5e5d5e"},stained:{file:"stained.webp",size:[.42,.62],average:"#99602f"},teak:{file:"teak.webp",size:[.3,.42],average:"#8c5730"},beech:{file:"beech.webp",size:[.5,.7],average:"#be8356"},desktop:{file:"desktop.webp",size:[1,1],average:"#6d8d86",fit:!0,glow:.75},lace:{file:"lace.webp",size:[.52,.52],average:"#7c989a"},velvet:{file:"velvet.webp",size:[.9,.9],average:"#8f938a"},tapestry:{file:"tapestry.webp",size:[.48,.48],average:"#615c4f"},ruched:{file:"ruched.webp",size:[.6,.6],average:"#969a90"},fringe:{file:"fringe.webp",size:[.5,.5],average:"#b9b19a"},throw:{file:"throw.webp",size:[.9,.9],average:"#1d2232"},books:{file:"books.webp",size:[1,1],average:"#54443c",fit:!0},cds:{file:"cds.webp",size:[1,1],average:"#584e4a",fit:!0},videos:{file:"videos.webp",size:[1,1],average:"#604f41",fit:!0},crt:{file:"crt.webp",size:[1,1],average:"#2c2e2b",fit:!0}},music:{near:["living","bay","dining"],discs:[{id:"music-to-watch-girls-by",name:"Music to Watch Girls By",by:"Various artists",uri:"spotify:album:02F3n1WpxDOwGNX6fLP6to",colour:"linear-gradient(135deg, #f0a43a, #d9582e)"},{id:"spice",name:"Spice",by:"Spice Girls",uri:"spotify:album:3x2jF7blR6bFHtk4MccsyJ",colour:"linear-gradient(135deg, #e9eaee, #9ea2ab)"},{id:"now-34",name:"Now 34",by:"Various artists",uri:"spotify:playlist:717FesP9De3TtttcxyB0qS",colour:"linear-gradient(135deg, #4a7fe0, #7a3cc0)"}]},pets:[{id:"kelly",name:"Kelly",coat:{dark:"#17161a",light:"#ece7dd"},sure:"guess",note:"Black and white is right. Her markings, size, ears and coat are a guess: a medium collie sort of dog.",beds:[[4.2,yt,5.35],[4.35,yt,1.98],[1.45,yt,5.2],[1.72,rt,3.5],[3.7,rt,5.4],[4.75,rt,2.7],[1.2,yt,1.7]]}],eras:[{id:"1996",name:"1996"},{id:"2000",name:"2000"}],heights:[{id:"1996",year:"1996",label:"4\u20327\u2033",metres:1.397,era:"1996"},{id:"2000",year:"2000",label:"5\u20325\u2033",metres:1.651,era:"2000"},{id:"today",year:"Today",label:"6\u20322\u2033",metres:1.88,era:"2000"}],overlaps:[{room:"kitchen",x:[.88,1],y:[2.2,2.6],z:[2.5,2.76]}],shell:[{level:"ground",y0:pt,y1:-.04,finish:"walling",run:[[5.0882,7.24],[$t,7.24],[$t,-st],[-st,-st],[-st,7.64],[2.41,7.64],[2.41,7.24],[3.2318,7.24]]},{level:"ground",y0:-.04,y1:2.68,finish:"dash",run:[[5.0882,7.24],[$t,7.24],[$t,-st],[-st,-st],[-st,7.64],[2.41,7.64],[2.41,7.24],[3.2318,7.24]]},{level:"ground",y0:pt,y1:.62,finish:"walling",run:Bi},{level:"ground",y0:.62,y1:2.3,tone:"trim",run:Bi},{level:"ground",y0:2.3,y1:2.68,finish:"dash",run:[[3.2318,7.24],[5.0882,7.24]]},{level:"first",y0:2.68,y1:4.95,finish:"dash",run:[...sn].reverse().concat([sn[sn.length-1]])}],footprint:{ground:[[-st,-st],[$t,-st],[$t,7.24],[5.0882,7.24],[4.56,7.6],[3.76,7.6],[3.2318,7.24],[2.41,7.24],[2.41,7.64],[-st,7.64]],first:sn},pipes:Hi,roof:{thickness:.15,finish:"tiles",gableFinish:"dash",edgeColour:"#3f3a37",planes:[...Ni,...Ni.map(r=>({...r,points:r.points.map(Oi),own:!1}))],gables:[Fi,Fi.map(Oi)]},ground:{y:pt,patches:[{outline:K(-60,-60,70,80),tone:"grass",lift:0,finish:"lawn"},{outline:[[-4.5,8],[-1.45,8],[-1.45,12.6],[-.9,13.3],[-5.4,13.3]],tone:"paving",lift:.012,finish:"drive"},{outline:[[-1.65,-1.2],[-st,-1.2],[-st,7.64],[.8,7.64],[.8,8.35],[-1.45,8.35],[-1.65,8.35]],tone:"paving",lift:.016,finish:"flag"},{outline:Di([-3.4,0]),tone:"paving",lift:.012,finish:"flag",era:"1996"},{outline:[[-2.28,0],[-1.65,0],[-1.65,-1.2],[-1.771,-1.2]],tone:"paving",lift:.013,finish:"flag",era:"1996"},{outline:Di([-2.212,-2.8]),tone:"paving",lift:.012,finish:"gravel",era:"2000"},{outline:[[-1.65,8],[-st,8],[-st,-st],[6.28,-st],[5.64,-2.8],[-2.09,-2.8],[-3.28,0],[-4,2.95],[-1.65,2.95]],tone:"paving",lift:.024,finish:"patio",era:"2000"},{outline:K(-60,13.3,70,15.1),tone:"road",lift:.01,finish:"tarmac"},{outline:K(-5.6,15.1,-.7,16.4),tone:"road",lift:.01,finish:"tarmac"},{outline:K(-60,16.4,70,22.4),tone:"road",lift:.008,finish:"tarmac"}]},start:{at:[-1.7,14.3],yaw:-17},views:[jt("front","Front of house"),jt("hall","Hall"),jt("kitchen","Kitchen"),jt("dining","Living room, back"),jt("through","Back to front"),jt("living","Living room, front"),jt("landing","Landing"),jt("bed1","Bedroom 1"),jt("bed2","Bedroom 2"),jt("bed3","Bedroom 3"),jt("back","Back garden")]};var Ms="169";var Wi=0,Xi=1,qi=2,Yi=3,Zi=4,$i=5,Ji=6,Ki=7;var Ss=300;var Qi=1e3,bn=1001,ji=1002;var Rr=1006;var Cr=1008;var Pr=1009;var Ir=1023;var Cn=2300,ti=2301,qn=2302,ts=2400,es=2401,ns=2402;var ws="",be="srgb",_i="srgb-linear",Lr="display-p3",Es="display-p3-linear",ei="linear",is="srgb",ss="rec709",rs="p3";var Mn=2e3,os=2001,Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Cl=180/Math.PI;function yi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[t&255]+Dt[t>>8&255]+"-"+Dt[t>>16&15|64]+Dt[t>>24&255]+"-"+Dt[e&63|128]+Dt[e>>8&255]+"-"+Dt[e>>16&255]+Dt[e>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function Dr(r,t){return(r%t+t)%t}function Yn(r,t,e){return(1-e)*r+e*t}var Jt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],p=n[5],m=n[8],x=i[0],v=i[3],M=i[6],R=i[1],b=i[4],y=i[7],h=i[2],g=i[5],_=i[8];return s[0]=o*x+a*R+c*h,s[3]=o*v+a*b+c*g,s[6]=o*M+a*y+c*_,s[1]=l*x+u*R+f*h,s[4]=l*v+u*b+f*g,s[7]=l*M+u*y+f*_,s[2]=d*x+p*R+m*h,s[5]=d*v+p*b+m*g,s[8]=d*M+p*y+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,d=a*c-u*s,p=l*s-o*c,m=e*f+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(i*l-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(u*e-i*c)*x,t[5]=(i*s-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zn.makeScale(t,e)),this}rotate(t){return this.premultiply(Zn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zn=new ut;function as(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var cs=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ls=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),on={[_i]:{transfer:ei,primaries:ss,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[be]:{transfer:is,primaries:ss,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Es]:{transfer:ei,primaries:rs,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(ls),fromReference:r=>r.applyMatrix3(cs)},[Lr]:{transfer:is,primaries:rs,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(ls),fromReference:r=>r.applyMatrix3(cs).convertLinearToSRGB()}},Ur=new Set([_i,Es]),ne={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Ur.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=on[t].toReference,i=on[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return on[r].primaries},getTransfer:function(r){return r===ws?ei:on[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(on[t].luminanceCoefficients)}};function $e(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $n(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ge,ni=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ge===void 0&&(Ge=as("canvas")),Ge.width=t.width,Ge.height=t.height;let n=Ge.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ge}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=as("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$e(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($e(e[n]/255)*255):e[n]=$e(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nr=0,ii=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Jn(i[o].image)):s.push(Jn(i[o]))}else s=Jn(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Jn(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ni.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fr=0,cn=class r extends Pn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=bn,i=bn,s=Rr,o=Cr,a=Ir,c=Pr,l=r.DEFAULT_ANISOTROPY,u=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=yi(),this.name="",this.source=new ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ss)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case ji:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case ji:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ss;cn.DEFAULT_ANISOTROPY=1;var Se=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],d=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(f!==x||c!==d||l!==p||u!==m){let v=1-a,M=c*d+l*p+u*m+f*x,R=M>=0?1:-1,b=1-M*M;if(b>Number.EPSILON){let h=Math.sqrt(b),g=Math.atan2(h,M*R);v=Math.sin(v*g)/h,a=Math.sin(a*g)/h}let y=a*R;if(c=c*v+d*y,l=l*v+p*y,u=u*v+m*y,f=f*v+x*y,v===1-a){let h=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=h,l*=h,u*=h,f*=h}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+u*f+c*p-l*d,t[e+1]=c*m+u*d+l*f-a*p,t[e+2]=l*m+u*p+a*d-c*f,t[e+3]=u*m-a*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(s/2),d=c(n/2),p=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=d*u*f+l*p*m,this._y=l*p*f-d*u*m,this._z=l*u*m+d*p*f,this._w=l*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+l*p*m,this._y=l*p*f-d*u*m,this._z=l*u*m-d*p*f,this._w=l*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-l*p*m,this._y=l*p*f+d*u*m,this._z=l*u*m+d*p*f,this._w=l*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-l*p*m,this._y=l*p*f+d*u*m,this._z=l*u*m-d*p*f,this._w=l*u*f+d*p*m;break;case"YZX":this._x=d*u*f+l*p*m,this._y=l*p*f+d*u*m,this._z=l*u*m-d*p*f,this._w=l*u*f-d*p*m;break;case"XZY":this._x=d*u*f-l*p*m,this._y=l*p*f-d*u*m,this._z=l*u*m+d*p*f,this._w=l*u*f+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-i)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-s*c,this._y=i*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mt=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=i+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kn.copy(this).projectOnVector(t),this.sub(Kn)}reflect(t){return this.sub(Kn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kn=new mt,hs=new Se;var Me=class r{constructor(t,e,n,i,s,o,a,c,l,u,f,d,p,m,x,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,u,f,d,p,m,x,v)}set(t,e,n,i,s,o,a,c,l,u,f,d,p,m,x,v){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=s,M[5]=o,M[9]=a,M[13]=c,M[2]=l,M[6]=u,M[10]=f,M[14]=d,M[3]=p,M[7]=m,M[11]=x,M[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/We.setFromMatrixColumn(t,0).length(),s=1/We.setFromMatrixColumn(t,1).length(),o=1/We.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,p=o*f,m=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,p=c*f,m=l*u,x=l*f;e[0]=d+x*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,p=c*f,m=l*u,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,p=o*f,m=a*u,x=a*f;e[0]=c*u,e[4]=m*l-p,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=x-d*f,e[8]=m*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,p=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+x,e[5]=o*u,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Or,t,Br)}lookAt(t,e,n){let i=this.elements;return Wt.subVectors(t,e),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),xe.crossVectors(n,Wt),xe.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),xe.crossVectors(n,Wt)),xe.normalize(),Sn.crossVectors(Wt,xe),i[0]=xe.x,i[4]=Sn.x,i[8]=Wt.x,i[1]=xe.y,i[5]=Sn.y,i[9]=Wt.y,i[2]=xe.z,i[6]=Sn.z,i[10]=Wt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],p=n[13],m=n[2],x=n[6],v=n[10],M=n[14],R=n[3],b=n[7],y=n[11],h=n[15],g=i[0],_=i[4],w=i[8],S=i[12],L=i[1],E=i[5],D=i[9],I=i[13],O=i[2],T=i[6],P=i[10],A=i[14],U=i[3],N=i[7],z=i[11],C=i[15];return s[0]=o*g+a*L+c*O+l*U,s[4]=o*_+a*E+c*T+l*N,s[8]=o*w+a*D+c*P+l*z,s[12]=o*S+a*I+c*A+l*C,s[1]=u*g+f*L+d*O+p*U,s[5]=u*_+f*E+d*T+p*N,s[9]=u*w+f*D+d*P+p*z,s[13]=u*S+f*I+d*A+p*C,s[2]=m*g+x*L+v*O+M*U,s[6]=m*_+x*E+v*T+M*N,s[10]=m*w+x*D+v*P+M*z,s[14]=m*S+x*I+v*A+M*C,s[3]=R*g+b*L+y*O+h*U,s[7]=R*_+b*E+y*T+h*N,s[11]=R*w+b*D+y*P+h*z,s[15]=R*S+b*I+y*A+h*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],p=t[14],m=t[3],x=t[7],v=t[11],M=t[15];return m*(+s*c*f-i*l*f-s*a*d+n*l*d+i*a*p-n*c*p)+x*(+e*c*p-e*l*d+s*o*d-i*o*p+i*l*u-s*c*u)+v*(+e*l*f-e*a*p-s*o*f+n*o*p+s*a*u-n*l*u)+M*(-i*a*u-e*c*f+e*a*d+i*o*f-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],p=t[11],m=t[12],x=t[13],v=t[14],M=t[15],R=f*v*l-x*d*l+x*c*p-a*v*p-f*c*M+a*d*M,b=m*d*l-u*v*l-m*c*p+o*v*p+u*c*M-o*d*M,y=u*x*l-m*f*l+m*a*p-o*x*p-u*a*M+o*f*M,h=m*f*c-u*x*c-m*a*d+o*x*d+u*a*v-o*f*v,g=e*R+n*b+i*y+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=R*_,t[1]=(x*d*s-f*v*s-x*i*p+n*v*p+f*i*M-n*d*M)*_,t[2]=(a*v*s-x*c*s+x*i*l-n*v*l-a*i*M+n*c*M)*_,t[3]=(f*c*s-a*d*s-f*i*l+n*d*l+a*i*p-n*c*p)*_,t[4]=b*_,t[5]=(u*v*s-m*d*s+m*i*p-e*v*p-u*i*M+e*d*M)*_,t[6]=(m*c*s-o*v*s-m*i*l+e*v*l+o*i*M-e*c*M)*_,t[7]=(o*d*s-u*c*s+u*i*l-e*d*l-o*i*p+e*c*p)*_,t[8]=y*_,t[9]=(m*f*s-u*x*s-m*n*p+e*x*p+u*n*M-e*f*M)*_,t[10]=(o*x*s-m*a*s+m*n*l-e*x*l-o*n*M+e*a*M)*_,t[11]=(u*a*s-o*f*s-u*n*l+e*f*l+o*n*p-e*a*p)*_,t[12]=h*_,t[13]=(u*x*i-m*f*i+m*n*d-e*x*d-u*n*v+e*f*v)*_,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*v-e*a*v)*_,t[15]=(o*f*i-u*a*i+u*n*c-e*f*c-o*n*d+e*a*d)*_,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,d=s*l,p=s*u,m=s*f,x=o*u,v=o*f,M=a*f,R=c*l,b=c*u,y=c*f,h=n.x,g=n.y,_=n.z;return i[0]=(1-(x+M))*h,i[1]=(p+y)*h,i[2]=(m-b)*h,i[3]=0,i[4]=(p-y)*g,i[5]=(1-(d+M))*g,i[6]=(v+R)*g,i[7]=0,i[8]=(m+b)*_,i[9]=(v-R)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=We.set(i[0],i[1],i[2]).length(),o=We.set(i[4],i[5],i[6]).length(),a=We.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ie.copy(this);let l=1/s,u=1/o,f=1/a;return ie.elements[0]*=l,ie.elements[1]*=l,ie.elements[2]*=l,ie.elements[4]*=u,ie.elements[5]*=u,ie.elements[6]*=u,ie.elements[8]*=f,ie.elements[9]*=f,ie.elements[10]*=f,e.setFromRotationMatrix(ie),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Mn){let c=this.elements,l=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(a===Mn)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===os)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Mn){let c=this.elements,l=1/(e-t),u=1/(n-i),f=1/(o-s),d=(e+t)*l,p=(n+i)*u,m,x;if(a===Mn)m=(o+s)*f,x=-2*f;else if(a===os)m=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},We=new mt,ie=new Me,Or=new mt(0,0,0),Br=new mt(1,1,1),xe=new mt,Sn=new mt,Wt=new mt,us=new Me,ds=new Se,In=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return us.makeRotationFromQuaternion(t),this.setFromRotationMatrix(us,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ds.setFromEuler(this),this.setFromQuaternion(ds,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var si=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zr=0,fs=new mt,Xe=new Se,me=new Me,wn=new mt,an=new mt,kr=new mt,Vr=new Se,ps=new mt(1,0,0),ms=new mt(0,1,0),gs=new mt(0,0,1),_s={type:"added"},Hr={type:"removed"},qe={type:"childadded",child:null},Qn={type:"childremoved",child:null},ln=class r extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zr++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new mt,e=new In,n=new Se,i=new mt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new ut}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new si,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xe.setFromAxisAngle(t,e),this.quaternion.multiply(Xe),this}rotateOnWorldAxis(t,e){return Xe.setFromAxisAngle(t,e),this.quaternion.premultiply(Xe),this}rotateX(t){return this.rotateOnAxis(ps,t)}rotateY(t){return this.rotateOnAxis(ms,t)}rotateZ(t){return this.rotateOnAxis(gs,t)}translateOnAxis(t,e){return fs.copy(t).applyQuaternion(this.quaternion),this.position.add(fs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ps,t)}translateY(t){return this.translateOnAxis(ms,t)}translateZ(t){return this.translateOnAxis(gs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(me.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wn.copy(t):wn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),an.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?me.lookAt(an,wn,this.up):me.lookAt(wn,an,this.up),this.quaternion.setFromRotationMatrix(me),i&&(me.extractRotation(i.matrixWorld),Xe.setFromRotationMatrix(me),this.quaternion.premultiply(Xe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_s),qe.child=t,this.dispatchEvent(qe),qe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hr),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),me.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),me.multiply(t.parent.matrixWorld)),t.applyMatrix4(me),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_s),qe.child=t,this.dispatchEvent(qe),qe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,t,kr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,Vr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ln.DEFAULT_UP=new mt(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ts={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ve={h:0,s:0,l:0},En={h:0,s:0,l:0};function jn(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Dr(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=jn(o,s,t+1/3),this.g=jn(o,s,t),this.b=jn(o,s,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=Ts[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$e(t.r),this.g=$e(t.g),this.b=$e(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ne.fromWorkingColorSpace(Ut.copy(this),t),Math.round(Vt(Ut.r*255,0,255))*65536+Math.round(Vt(Ut.g*255,0,255))*256+Math.round(Vt(Ut.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ut.copy(this),e);let n=Ut.r,i=Ut.g,s=Ut.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ut.copy(this),e),t.r=Ut.r,t.g=Ut.g,t.b=Ut.b,t}getStyle(t=be){ne.fromWorkingColorSpace(Ut.copy(this),t);let e=Ut.r,n=Ut.g,i=Ut.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ve),this.setHSL(ve.h+t,ve.s+e,ve.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ve),t.getHSL(En);let n=Yn(ve.h,En.h,e),i=Yn(ve.s,En.s,e),s=Yn(ve.l,En.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Lt;Lt.NAMES=Ts;function Gr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function kt(r){let t={};for(let e=0;e<r.length;e++){let n=Gr(r[e]);for(let i in n)t[i]=n[i]}return t}var Wr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xr=`#ifdef USE_ALPHAHASH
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
#endif`,qr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$r=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jr=`#ifdef USE_AOMAP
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
#endif`,Kr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qr=`#ifdef USE_BATCHING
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
#endif`,jr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,to=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,no=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,io=`#ifdef USE_IRIDESCENCE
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
#endif`,so=`#ifdef USE_BUMPMAP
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
#endif`,ro=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ao=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,co=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ho=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fo=`#if defined( USE_COLOR_ALPHA )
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
#endif`,po=`#define PI 3.141592653589793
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
} // validated`,mo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,go=`vec3 transformedNormal = objectNormal;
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
#endif`,_o=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bo="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mo=`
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
}`,So=`#ifdef USE_ENVMAP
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
#endif`,wo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eo=`#ifdef USE_ENVMAP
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
#endif`,To=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ao=`#ifdef USE_ENVMAP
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
#endif`,Ro=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Co=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Po=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Io=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lo=`#ifdef USE_GRADIENTMAP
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
}`,Do=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,No=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fo=`uniform bool receiveShadow;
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
#endif`,Oo=`#ifdef USE_ENVMAP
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
#endif`,Bo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ko=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ho=`PhysicalMaterial material;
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
#endif`,Go=`struct PhysicalMaterial {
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
}`,Wo=`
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
#endif`,Xo=`#if defined( RE_IndirectDiffuse )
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
#endif`,qo=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yo=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zo=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$o=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jo=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ko=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qo=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jo=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ta=`#if defined( USE_POINTS_UV )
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
#endif`,ea=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,na=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ia=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sa=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ra=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oa=`#ifdef USE_MORPHTARGETS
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
#endif`,aa=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ca=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,la=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ha=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ua=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,da=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fa=`#ifdef USE_NORMALMAP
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
#endif`,pa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ma=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ga=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_a=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ya=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xa=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,va=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ba=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ma=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sa=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ea=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ta=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Aa=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ra=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ca=`float getShadowMask() {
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
}`,Pa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ia=`#ifdef USE_SKINNING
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
#endif`,La=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Da=`#ifdef USE_SKINNING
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
#endif`,Ua=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Na=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fa=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oa=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ba=`#ifdef USE_TRANSMISSION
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
#endif`,za=`#ifdef USE_TRANSMISSION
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
#endif`,ka=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Va=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ha=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ga=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xa=`uniform sampler2D t2D;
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
}`,qa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ya=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Za=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$a=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ja=`#include <common>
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
}`,Ka=`#if DEPTH_PACKING == 3200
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
}`,Qa=`#define DISTANCE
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
}`,ja=`#define DISTANCE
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
}`,tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ec=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nc=`uniform float scale;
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
}`,ic=`uniform vec3 diffuse;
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
}`,sc=`#include <common>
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
}`,rc=`uniform vec3 diffuse;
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
}`,oc=`#define LAMBERT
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
}`,ac=`#define LAMBERT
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
}`,cc=`#define MATCAP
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
}`,lc=`#define MATCAP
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
}`,hc=`#define NORMAL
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
}`,uc=`#define NORMAL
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
}`,dc=`#define PHONG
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
}`,fc=`#define PHONG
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
}`,pc=`#define STANDARD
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
}`,mc=`#define STANDARD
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
}`,gc=`#define TOON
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
}`,_c=`#define TOON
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
}`,yc=`uniform float size;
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
}`,xc=`uniform vec3 diffuse;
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
}`,vc=`#include <common>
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
}`,bc=`uniform vec3 color;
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
}`,Mc=`uniform float rotation;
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
}`,Sc=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Wr,alphahash_pars_fragment:Xr,alphamap_fragment:qr,alphamap_pars_fragment:Yr,alphatest_fragment:Zr,alphatest_pars_fragment:$r,aomap_fragment:Jr,aomap_pars_fragment:Kr,batching_pars_vertex:Qr,batching_vertex:jr,begin_vertex:to,beginnormal_vertex:eo,bsdfs:no,iridescence_fragment:io,bumpmap_pars_fragment:so,clipping_planes_fragment:ro,clipping_planes_pars_fragment:oo,clipping_planes_pars_vertex:ao,clipping_planes_vertex:co,color_fragment:lo,color_pars_fragment:ho,color_pars_vertex:uo,color_vertex:fo,common:po,cube_uv_reflection_fragment:mo,defaultnormal_vertex:go,displacementmap_pars_vertex:_o,displacementmap_vertex:yo,emissivemap_fragment:xo,emissivemap_pars_fragment:vo,colorspace_fragment:bo,colorspace_pars_fragment:Mo,envmap_fragment:So,envmap_common_pars_fragment:wo,envmap_pars_fragment:Eo,envmap_pars_vertex:To,envmap_physical_pars_fragment:Oo,envmap_vertex:Ao,fog_vertex:Ro,fog_pars_vertex:Co,fog_fragment:Po,fog_pars_fragment:Io,gradientmap_pars_fragment:Lo,lightmap_pars_fragment:Do,lights_lambert_fragment:Uo,lights_lambert_pars_fragment:No,lights_pars_begin:Fo,lights_toon_fragment:Bo,lights_toon_pars_fragment:zo,lights_phong_fragment:ko,lights_phong_pars_fragment:Vo,lights_physical_fragment:Ho,lights_physical_pars_fragment:Go,lights_fragment_begin:Wo,lights_fragment_maps:Xo,lights_fragment_end:qo,logdepthbuf_fragment:Yo,logdepthbuf_pars_fragment:Zo,logdepthbuf_pars_vertex:$o,logdepthbuf_vertex:Jo,map_fragment:Ko,map_pars_fragment:Qo,map_particle_fragment:jo,map_particle_pars_fragment:ta,metalnessmap_fragment:ea,metalnessmap_pars_fragment:na,morphinstance_vertex:ia,morphcolor_vertex:sa,morphnormal_vertex:ra,morphtarget_pars_vertex:oa,morphtarget_vertex:aa,normal_fragment_begin:ca,normal_fragment_maps:la,normal_pars_fragment:ha,normal_pars_vertex:ua,normal_vertex:da,normalmap_pars_fragment:fa,clearcoat_normal_fragment_begin:pa,clearcoat_normal_fragment_maps:ma,clearcoat_pars_fragment:ga,iridescence_pars_fragment:_a,opaque_fragment:ya,packing:xa,premultiplied_alpha_fragment:va,project_vertex:ba,dithering_fragment:Ma,dithering_pars_fragment:Sa,roughnessmap_fragment:wa,roughnessmap_pars_fragment:Ea,shadowmap_pars_fragment:Ta,shadowmap_pars_vertex:Aa,shadowmap_vertex:Ra,shadowmask_pars_fragment:Ca,skinbase_vertex:Pa,skinning_pars_vertex:Ia,skinning_vertex:La,skinnormal_vertex:Da,specularmap_fragment:Ua,specularmap_pars_fragment:Na,tonemapping_fragment:Fa,tonemapping_pars_fragment:Oa,transmission_fragment:Ba,transmission_pars_fragment:za,uv_pars_fragment:ka,uv_pars_vertex:Va,uv_vertex:Ha,worldpos_vertex:Ga,background_vert:Wa,background_frag:Xa,backgroundCube_vert:qa,backgroundCube_frag:Ya,cube_vert:Za,cube_frag:$a,depth_vert:Ja,depth_frag:Ka,distanceRGBA_vert:Qa,distanceRGBA_frag:ja,equirect_vert:tc,equirect_frag:ec,linedashed_vert:nc,linedashed_frag:ic,meshbasic_vert:sc,meshbasic_frag:rc,meshlambert_vert:oc,meshlambert_frag:ac,meshmatcap_vert:cc,meshmatcap_frag:lc,meshnormal_vert:hc,meshnormal_frag:uc,meshphong_vert:dc,meshphong_frag:fc,meshphysical_vert:pc,meshphysical_frag:mc,meshtoon_vert:gc,meshtoon_frag:_c,points_vert:yc,points_frag:xc,shadow_vert:vc,shadow_frag:bc,sprite_vert:Mc,sprite_frag:Sc},q={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ys={basic:{uniforms:kt([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:kt([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new Lt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:kt([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:kt([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:kt([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new Lt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:kt([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:kt([q.points,q.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:kt([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:kt([q.common,q.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:kt([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:kt([q.sprite,q.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:kt([q.common,q.displacementmap,{referencePosition:{value:new mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:kt([q.lights,q.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ys.physical={uniforms:kt([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Pe=(1+Math.sqrt(5))/2,Ye=1/Pe,Pl=[new mt(-Pe,Ye,0),new mt(Pe,Ye,0),new mt(-Ye,0,Pe),new mt(Ye,0,Pe),new mt(0,Pe,-Ye),new mt(0,Pe,Ye),new mt(-1,1,-1),new mt(1,1,-1),new mt(-1,1,1),new mt(1,1,1)];var Il=new Float32Array(16),Ll=new Float32Array(9),Dl=new Float32Array(4);var Ul={[Wi]:Xi,[qi]:Ji,[Zi]:Ki,[Yi]:$i,[Xi]:Wi,[Ji]:qi,[Ki]:Zi,[$i]:Yi};var wc={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=As(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,f,d,p;if(n&&(s=Cc(r,t,s,e)),r.length>80*e){a=l=r[0],c=u=r[1];for(let m=e;m<i;m+=e)f=r[m],d=r[m+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return hn(s,o,e,a,c,p,0),o}};function As(r,t,e,n,i){let s,o;if(i===kc(r,t,e,n)>0)for(s=t;s<e;s+=n)o=xs(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=xs(s,r[s],r[s+1],o);return o&&Un(o,o.next)&&(dn(o),o=o.next),o}function Ie(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Un(e,e.next)||Tt(e.prev,e,e.next)===0)){if(dn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hn(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Uc(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?Tc(r,n,i,s):Ec(r)){t.push(c.i/e|0),t.push(r.i/e|0),t.push(l.i/e|0),dn(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=Ac(Ie(r),t,e),hn(r,t,e,n,i,s,2)):o===2&&Rc(r,t,e,n,i,s):hn(Ie(r),t,e,n,i,s,1);break}}}function Ec(r){let t=r.prev,e=r,n=r.next;if(Tt(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=i<s?i<o?i:o:s<o?s:o,f=a<c?a<l?a:l:c<l?c:l,d=i>s?i>o?i:o:s>o?s:o,p=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=p&&Ze(i,a,s,c,o,l,m.x,m.y)&&Tt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tc(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Tt(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,u=i.y,f=s.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,m=u<f?u<d?u:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,v=u>f?u>d?u:d:f>d?f:d,M=ri(p,m,t,e,n),R=ri(x,v,t,e,n),b=r.prevZ,y=r.nextZ;for(;b&&b.z>=M&&y&&y.z<=R;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=v&&b!==i&&b!==o&&Ze(a,u,c,f,l,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=m&&y.y<=v&&y!==i&&y!==o&&Ze(a,u,c,f,l,d,y.x,y.y)&&Tt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=M;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=v&&b!==i&&b!==o&&Ze(a,u,c,f,l,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=R;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=v&&y!==i&&y!==o&&Ze(a,u,c,f,l,d,y.x,y.y)&&Tt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ac(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Un(i,s)&&Rs(i,n,n.next,s)&&un(i,s)&&un(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),dn(n),dn(n.next),n=r=s),n=n.next}while(n!==r);return Ie(n)}function Rc(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Oc(o,a)){let c=Cs(o,a);o=Ie(o,o.next),c=Ie(c,c.next),hn(o,t,e,n,i,s,0),hn(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Cc(r,t,e,n){let i=[],s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=As(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Fc(l));for(i.sort(Pc),s=0;s<i.length;s++)e=Ic(i[s],e);return e}function Pc(r,t){return r.x-t.x}function Ic(r,t){let e=Lc(r,t);if(!e)return t;let n=Cs(e,r);return Ie(n,n.next),Ie(e,e.next)}function Lc(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,u=1/0,f;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&Ze(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),un(e,r)&&(f<u||f===u&&(e.x>i.x||e.x===i.x&&Dc(i,e)))&&(i=e,u=f)),e=e.next;while(e!==a);return i}function Dc(r,t){return Tt(r.prev,r,t.prev)<0&&Tt(t.next,r,r.next)<0}function Uc(r,t,e,n){let i=r;do i.z===0&&(i.z=ri(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Nc(i)}function Nc(r){let t,e,n,i,s,o,a,c,l=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,l*=2}while(o>1);return r}function ri(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Fc(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ze(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Oc(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Bc(r,t)&&(un(r,t)&&un(t,r)&&zc(r,t)&&(Tt(r.prev,r,t.prev)||Tt(r,t.prev,t))||Un(r,t)&&Tt(r.prev,r,r.next)>0&&Tt(t.prev,t,t.next)>0)}function Tt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Un(r,t){return r.x===t.x&&r.y===t.y}function Rs(r,t,e,n){let i=An(Tt(r,t,e)),s=An(Tt(r,t,n)),o=An(Tt(e,n,r)),a=An(Tt(e,n,t));return!!(i!==s&&o!==a||i===0&&Tn(r,e,t)||s===0&&Tn(r,n,t)||o===0&&Tn(e,r,n)||a===0&&Tn(e,t,n))}function Tn(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function An(r){return r>0?1:r<0?-1:0}function Bc(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Rs(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function un(r,t){return Tt(r.prev,r,r.next)<0?Tt(r,t,r.next)>=0&&Tt(r,r.prev,t)>=0:Tt(r,t,r.prev)<0||Tt(r,r.next,t)<0}function zc(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Cs(r,t){let e=new oi(r.i,r.x,r.y),n=new oi(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function xs(r,t,e,n){let i=new oi(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function dn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function oi(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kc(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Ln=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];vs(t),bs(n,t);let o=t.length;e.forEach(vs);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,bs(n,e[c]);let a=wc.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function vs(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function bs(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}function Rn(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Vc(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Je=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ai=class extends Je{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ts,endingEnd:ts}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case es:s=t,a=2*e-n;break;case ns:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case es:o=t,c=2*n-e;break;case ns:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),x=m*m,v=x*m,M=-d*v+2*d*x-d*m,R=(1+d)*v+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-p)*v+(1.5+p)*x+.5*m,y=p*v-p*x;for(let h=0;h!==a;++h)s[h]=M*o[u+h]+R*o[l+h]+b*o[c+h]+y*o[f+h];return s}},ci=class extends Je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*u;return s}},li=class extends Je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},se=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rn(e,this.TimeBufferType),this.values=Rn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rn(t.times,Array),values:Rn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new li(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ci(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ai(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cn:e=this.InterpolantFactoryMethodDiscrete;break;case ti:e=this.InterpolantFactoryMethodLinear;break;case qn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cn;case this.InterpolantFactoryMethodLinear:return ti;case this.InterpolantFactoryMethodSmooth:return qn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Vc(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qn,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};se.prototype.TimeBufferType=Float32Array;se.prototype.ValueBufferType=Float32Array;se.prototype.DefaultInterpolation=ti;var Le=class extends se{constructor(t,e,n){super(t,e,n)}};Le.prototype.ValueTypeName="bool";Le.prototype.ValueBufferType=Array;Le.prototype.DefaultInterpolation=Cn;Le.prototype.InterpolantFactoryMethodLinear=void 0;Le.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends se{};hi.prototype.ValueTypeName="color";var ui=class extends se{};ui.prototype.ValueTypeName="number";var di=class extends Je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)Se.slerpFlat(s,0,o,l-a,o,l,c);return s}},Dn=class extends se{InterpolantFactoryMethodLinear(t){return new di(this.times,this.values,this.getValueSize(),t)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var De=class extends se{constructor(t,e,n){super(t,e,n)}};De.prototype.ValueTypeName="string";De.prototype.ValueBufferType=Array;De.prototype.DefaultInterpolation=Cn;De.prototype.InterpolantFactoryMethodLinear=void 0;De.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends se{};fi.prototype.ValueTypeName="vector";var pi=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},Hc=new pi,mi=class{constructor(t){this.manager=t!==void 0?t:Hc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi="\\[\\]\\.:\\/",Gc=new RegExp("["+xi+"]","g"),vi="[^"+xi+"]",Wc="[^"+xi.replace("\\.","")+"]",Xc=/((?:WC+[\/:])*)/.source.replace("WC",vi),qc=/(WCOD+)?/.source.replace("WCOD",Wc),Yc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vi),Zc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vi),$c=new RegExp("^"+Xc+qc+Yc+Zc+"$"),Jc=["material","materials","bones","map"],gi=class{constructor(t,e,n){let i=n||St.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},St=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gc,"")}static parseTrackName(t){let e=$c.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Jc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=gi;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ms}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ms);var Nn=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],nt=(r,t,e=1)=>[r[0]+t[0]*e,r[1]+t[1]*e,r[2]+t[2]*e],ae=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],Kt=r=>{let t=Math.hypot(...r)||1;return[r[0]/t,r[1]/t,r[2]/t]},Ke=(r,t)=>`#${[1,3,5].map(e=>Math.round(parseInt(r.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join("")}`,xt=(r,t)=>{let e=[0,0,0];return r.forEach((n,i)=>{e=nt(e,ae(n,r[(i+1)%r.length]))}),{points:r,facing:Kt(e),...t}},ce=(r,t,e=t)=>[xt(r,t),xt([...r].reverse(),e)],ft=(r,t,e,n)=>J(r,t,e,"#fff").map(i=>({...i,colour:void 0,...n}));function ot(r,t,e,n,i=6){let s=Nn(t,r),o=Kt(s),a=Kt(Math.abs(o[1])>.9?ae(o,[0,0,1]):ae(o,[0,1,0])),c=ae(a,o),l=[],u=(p,m)=>{let x=(m+.5)/i*2*Math.PI,[v,M]=e[p];return nt(nt(nt(r,s,v),a,Math.cos(x)*M),c,Math.sin(x)*M)},f=p=>nt(r,s,e[p][0]);for(let p=0;p+1<e.length;p++)for(let m=0;m<i;m++){let x=[u(p,m),u(p,m+1),u(p+1,m+1),u(p+1,m)],v=x.reduce((b,y)=>nt(b,y,.25),[0,0,0]),M=nt(f(p),Nn(f(p+1),f(p)),.5),R=typeof n=="function"?n(p,m):n;l.push({points:x.filter((b,y)=>{let h=x[(y+1)%4];return Math.hypot(...Nn(b,h))>1e-4}),facing:nt(Kt(Nn(v,M)),o,-(e[p+1][1]-e[p][1])/Math.max(.004,(e[p+1][0]-e[p][0])*Math.hypot(...s))),...R})}let d=typeof n=="function"?n(0,0):n;for(let[p,m]of[[0,-1],[e.length-1,1]])e[p][1]>.004&&l.push({points:Array.from({length:i},(x,v)=>u(p,v)),facing:[o[0]*m,o[1]*m,o[2]*m],...d});return l.filter(p=>p.points.length>2)}function Ps(r){let t=r.count??1,e=r.finish,n={finish:e??"velvet"},i={finish:e??"tapestry"},s={finish:e??"ruched"},o={finish:e??"fringe"},a=t>1?.57:.58,c=a*t/2,l=[],u=.42,f=-.4;for(let v=0;v<t;v++){let M=-c+v*a+.004,R=M+a-.008,b=[[.3,u-.03],[.325,u+.005],[.4,u+.012],[.445,u-.02],[.462,u-.1],[.45,-.24]];b.slice(1).forEach(([P,A],U)=>l.push({points:[[M,b[U][0],b[U][1]],[R,b[U][0],b[U][1]],[R,P,A],[M,P,A]],facing:[0,U<2?.1:1,U<3?1:.1],...U>2?i:n})),v&&l.push(...ft([M-.01,.3,M-.002,.44],-.2,u-.03,{colour:"#3c3d38"}));let y=(M+R)/2,h=a*(t>1?.39:.45),g=a*(t>1?.52:.73),_=14,w=.43,S=t>1?.98:1.02,L=P=>Math.sign(P)*Math.abs(P)**.78,E=(P,A)=>{let U=[[y-h+P,w,A]],N=z=>A-(z-w)*.2;for(let z=0;z<=_;z++){let C=Math.PI-z/_*Math.PI,G=g-P,B=w+.25+L(Math.sin(C))*(S-w-.25-P);U.push([y+L(Math.cos(C))*G,B,N(B)])}return U.push([y+h-P,w,A]),U},D=E(.055,-.2),I=E(.022,-.165),O=E(0,-.2),T=E(.004,-.32);l.push({points:[...D].reverse(),facing:[0,.2,1],...i});for(let P=0;P+1<D.length;P++){let A=(N,z,C)=>l.push({points:[N[P],N[P+1],z[P+1],z[P]],facing:C,...n}),U=[(D[P][0]+D[P+1][0])/2-y,(D[P][1]+D[P+1][1])/2-.68,0];A(D,I,nt([0,0,1],U,-.6)),A(I,O,nt([0,0,1],U,1.5)),A(O,T,U)}l.push({points:T,facing:[0,0,-1],...n})}t>1&&l.push(...ft([-c,.4,c,.82],-.36,-.29,n));let d=[[0,.42],[-.004,.52],[.012,.585],[.055,.63],[.115,.637],[.17,.605],[.195,.55],[.18,.5],[.148,.47],[.138,.14]],p=[f,-.15,.12,.33,u],m=[.13,.085,.035,.005,0];for(let v of[-1,1]){let M=(R,b)=>{let[y,h]=d[R];return[v*(c+y),h+(h>.45?m[b]:0),p[b]]};for(let R=0;R+1<p.length;R++)for(let b=0;b+1<d.length;b++){let[y,h]=d[b],[g,_]=d[b+1];l.push({points:[M(b,R),M(b+1,R),M(b+1,R+1),M(b,R+1)],facing:[-(_-h)*v,g-y,1e-4],...n})}if(l.push({points:d.map((R,b)=>M(b,p.length-1)).concat([[v*c,.14,u]]),facing:[0,0,1],...s},{points:d.map((R,b)=>M(b,0)).concat([[v*c,.14,f]]),facing:[0,0,-1],...n}),!e){let R=[[.105,.14],[.142,.14],[.15,.46],[.176,.53],[.15,.578],[.12,.54],[.112,.46]];l.push({points:R.map(([b,y])=>[v*(c+b),y,u+.012]),facing:[0,0,1],colour:"#6b2c1d"}),R.forEach((b,y)=>{let h=R[(y+1)%R.length];l.push({points:[[v*(c+b[0]),b[1],u],[v*(c+h[0]),h[1],u],[v*(c+h[0]),h[1],u+.012],[v*(c+b[0]),b[1],u+.012]],facing:[(h[1]-b[1])*v,-(h[0]-b[0]),0],colour:"#5a2418"})})}}let x=c+.14;l.push(...ft([-c,.14,c,.3],u-.06,u-.005,s),{points:[[-x,.14,f],[x,.14,f],[x,.52,f],[-x,.52,f]],facing:[0,0,-1],...n});for(let v of ft([-x-.008,.018,x+.008,.15],f-.006,u+.016,o))Math.abs(v.facing[1])<.5&&l.push(v);if(r.colour){let[v,M,R]=[c-.21,.63,-.03],b=.2,y=[-1,-.45,.45,1],h=(g,_,w)=>{let S=(1-y[g]**4)*(1-y[_]**4)*.075*w,L=y[g]*b*(1-.06*(1-Math.abs(y[_]))),E=y[_]*b*(1-.06*(1-Math.abs(y[g]))),D=.35,I=L*Math.cos(D)-E*Math.sin(D),O=L*Math.sin(D)+E*Math.cos(D);return[v+I,M+O*.93-S*.3,R-O*.36+S]};for(let g=0;g<3;g++)for(let _=0;_<3;_++)for(let w of[1,-1])l.push({points:[h(g,_,w),h(g+1,_,w),h(g+1,_+1,w),h(g,_+1,w)],facing:[0,.36*w,w],colour:r.colour})}return l}var Kc={colour:"#7b4423"};function Is(){let r=[],t=Kc,e=[[0,.012],[.32,.019],[.42,.013],[.46,.021],[.52,.014],[.76,.024],[.88,.015],[1,.018]],n=[[-.17,-.19],[.17,-.19],[.215,-.08],[.225,.08],[.19,.19],[0,.205],[-.19,.19],[-.225,.08],[-.215,-.08]];r.push({points:n.map(([d,p])=>[d,.45,p]),facing:[0,1,0],...t},{points:n.map(([d,p])=>[d*.92,.41,p*.92]),facing:[0,-1,0],...t}),n.forEach((d,p)=>{let m=n[(p+1)%n.length];r.push({points:[[d[0],.45,d[1]],[m[0],.45,m[1]],[m[0]*.92,.41,m[1]*.92],[d[0]*.92,.41,d[1]*.92]],facing:[d[0]+m[0],-.1,d[1]+m[1]],...t})});let i=(d,p)=>[[d*.215,0,p*.225],[d*.145,.415,p*.14]];for(let d of[-1,1]){for(let p of[-1,1])r.push(...ot(...i(d,p),e,t));r.push(...ot([d*.19,.15,-.195],[d*.19,.15,.195],[[0,.008],[.3,.013],[.5,.017],[.7,.013],[1,.008]],t,5))}r.push(...ot([-.19,.15,0],[.19,.15,0],[[0,.008],[.35,.013],[.5,.017],[.65,.013],[1,.008]],t,5));let s=d=>-.165-(d-.45)*.22,o=d=>-.035*(1-(d/.21)**2);for(let d of[-.175,-.088,0,.088,.175]){let p=Math.abs(d)>.1?1.35:1;r.push(...ot([d*.94,.45,s(.45)+o(d)*.6],[d*1.05,.79,s(.79)+o(d)],[[0,.007],[.2,.011],[.26,.007],[.55,.013],[.75,.008],[.82,.012],[1,.007]].map(([m,x])=>[m,x*p]),t,5))}let a=[-.232,-.2,-.12,-.055,.055,.12,.2,.232],c=[.865,.888,.892,.902,.902,.892,.888,.865],l=[.81,.79,.784,.784,.784,.784,.79,.81],u=.02,f=(d,p,m)=>[a[d],p,s(p)+o(a[d])+m*u/2];for(let d=0;d+1<a.length;d++)for(let p of[1,-1]){let m=d===3,x=m?[[l[d],.832],[.862,c[d]]]:[[0,0]];m?x.forEach(([v,M])=>r.push({points:[f(d,v,p),f(d+1,v,p),f(d+1,M,p),f(d,M,p)],facing:[0,.2*p,p],...t})):r.push({points:[f(d,l[d],p),f(d+1,l[d+1],p),f(d+1,c[d+1],p),f(d,c[d],p)],facing:[0,.2*p,p],...t}),p>0&&r.push({points:[f(d,c[d],1),f(d+1,c[d+1],1),f(d+1,c[d+1],-1),f(d,c[d],-1)],facing:[0,1,0],...t},{points:[f(d,l[d],1),f(d+1,l[d+1],1),f(d+1,l[d+1],-1),f(d,l[d],-1)],facing:[0,-1,0],...t})}for(let[d,p]of[[.832,1],[.862,-1]])r.push({points:[f(3,d,1),f(4,d,1),f(4,d,-1),f(3,d,-1)],facing:[0,p,0],...t});return r}function Ls(r){let[t,e]=r.size,n=30,i=r.draw??1,s=-i*.2,o=[],a=t>.6?.6:1,[c,l,u,f]=r.tuck??[0,1,0,1],d=[0,.3,.55,.8,1],p=(m,x)=>{let v=s+i*(m/n*t+Math.sin(m*2.3)*.05*(t/n)*8*(m>0&&m<n?.12:0)),M=x===1?-e+Math.sin(m*1.3)*.008:-e*x,R=Math.max(0,-M-f)/Math.max(.01,e-f),b=((m%2?.036:-.02)+Math.sin(m*1.7)*.01)*a*(.75+.35*x),y=(v-c)/l;return[v,M,b-u*Math.min(1,R*1.35)*Math.exp(-(y**4))]};for(let m=0;m<n;m++)for(let x=0;x+1<d.length;x++){let v=[p(m,d[x+1]),p(m+1,d[x+1]),p(m+1,d[x]),p(m,d[x])],M=i>0?v:[v[1],v[0],v[3],v[2]],R=r.colour?m%2?Ke(r.colour,.84):r.colour:m%2?"#20233a":"#272b42";o.push(...ce(M,{colour:R}).map(b=>({...b,split:!0})))}for(let m=1;m<n;m+=4){let x=s+i*(m/n)*t;for(let v of J([x-.003,-.012,x+.003,.044],-.021,.021,"#8f7034"))o.push({...v,split:!0})}return o}function Ds(r){let t=r.size[0],e={colour:"#b08d47"},n=ot([-t/2,0,.07],[t/2,0,.07],[[0,.012],[1,.012]],e,7);for(let i of[-1,1])n.push(...ot([i*(t/2),0,.07],[i*(t/2+.06),0,.07],[[0,.013],[.15,.02],[.3,.012],[.6,.026],[.85,.02],[1,.002]],e,7),...J([i*(t/2-.12)-.012,-.012,i*(t/2-.12)+.012,.012],0,.07,"#a07f3e"));return n}function Us(r){let t=r.count??5,e={colour:"#b3904a"},n=[...ot([0,0,0],[0,-.38,0],[[0,.045],[.05,.05],[.09,.012],[.7,.012],[.74,.03],[.86,.04],[.93,.022],[.97,.01],[1,.012]],e,8)];for(let i=0;i<t;i++){let s=i/t*2*Math.PI+.3,o=[Math.cos(s),0,Math.sin(s)],a=(m,x)=>[o[0]*m,x,o[2]*m],c=[a(.03,-.3),a(.07,-.2),a(.13,-.155),a(.19,-.17),a(.21,-.215)];for(let m=0;m+1<c.length;m++)n.push(...ot(c[m],c[m+1],[[0,.006],[1,.006]],e,4).filter(x=>x.points.length===4));let l=6,u=a(.215,-.21),f=(m,x,v)=>[u[0]+Math.cos(m/l*2*Math.PI)*x,u[1]+v,u[2]+Math.sin(m/l*2*Math.PI)*x],d={colour:"#d9d6cb",lit:["#ffdda6",.95]},p={colour:"#e6e2d6",lit:["#ffeccb",1.1]};for(let m=0;m<l;m++)n.push(...ce([f(m,.02,0),f(m+1,.02,0),f(m+1,.062,-.05),f(m,.062,-.05)],d,p),...ce([f(m,.062,-.05),f(m+1,.062,-.05),f(m+.8,.08,-.11),f(m+.5,.098,-.15),f(m+.2,.08,-.11)],d,p))}return n}function Ns(r){let t=r.size?.[0]??.36,e=5,n={finish:"pine"},i=a=>Array.from({length:e+1},(c,l)=>{let u=l/e*(Math.PI/2),f=t*(.86+.14*Math.abs(Math.cos(2*u)));return[Math.cos(u)*f,a,Math.sin(u)*f]}),s=i(.022),o=i(0);return[{points:[[0,.022,0],...s],facing:[0,1,0],...n},{points:[[0,0,0],...o],facing:[0,-1,0],...n},...s.slice(1).map((a,c)=>({points:[o[c],o[c+1],a,s[c]],facing:[o[c][0]+o[c+1][0],0,o[c][2]+o[c+1][2]],...n}))]}function Fs(r){let t=r.size?.[0]??1,e=r.colour==="#e3d2b0",n={colour:"#b3904a"},i={colour:"#1b1c20"},s={colour:"#e3d2b0"},o=12,a=.27*t,c=.43*t,l=(f,d,p)=>[Math.cos(f/o*2*Math.PI)*d*t,p,Math.sin(f/o*2*Math.PI)*d*t],u=e?[...ot([0,0,0],[0,.03*t,0],[[0,.075],[.6,.07],[1,.05]],i,10),...ot([0,.03*t,0],[0,.29*t,0],[[0,.036],[.15,.026],[.35,.03],[.5,.02],[.68,.028],[.8,.014],[.9,.02],[1,.008]],s,7)]:[...ot([0,0,0],[0,.29*t,0],[[0,.065],[.06,.062],[.1,.035],[.16,.018],[.5,.016]],i,8),...ot([0,.145*t,0],[0,.31*t,0],[[0,.024],[.08,.024],[.14,.012],[.8,.014],[1,.01]],n,8)];for(let f=0;f<o;f++)u.push(...ce([l(f,.15,a),l(f+1,.15,a),l(f+1,.055,c),l(f,.055,c)],{colour:e?"#232a49":"#1d1c1f",lit:["#3a2a18",.35]},{colour:"#e9dfc6",lit:["#ffd89a",1.1]}));return u.map(f=>{let d=f.points.reduce((p,m)=>nt(p,m,1/f.points.length),[0,0,0]);return f.lit&&f.lit[1]<1?{...f,facing:[d[0],.4*t*.1,d[2]]}:f.lit?{...f,facing:[-d[0],-.01,-d[2]]}:f})}function Os(r){let t=r.size?.[1]??1.5,e=[...Qe(.15,.26,"#7b5a45",12)],n=["#26351f","#1f2c1a","#30422a"],i=5,s=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<15;o++){let a=o*2.4,c=(o+1)/15,l=[Math.cos(a)*(.1+.2*s()),.42+(t-.45)*c,Math.sin(a)*(.1+.2*s())],u=[l[0]*.15,.25+(t-.6)*c*.8,l[2]*.15];e.push(...ot(u,l,[[0,.005],[1,.003]],{colour:"#4a4a30"},3).filter(f=>f.points.length===4));for(let f=0;f<7;f++){let d=f/7*2*Math.PI+s(),p=.09+.05*s(),m=[Math.cos(d),0,Math.sin(d)],x=[-m[2]*.024,0,m[0]*.024],v=nt(nt(l,m,p*.5),[0,-.012,0]),M=nt(nt(l,m,p),[0,-.06-.03*s(),0]);e.push(...ce([l,nt(v,x),M,nt(v,x,-1)],{colour:n[f%3]}))}}return t>1&&e.push(...ot([0,.2,0],[0,t-.3,0],[[0,.012],[1,.007]],{colour:"#4d4030"},5)),e}function Bs(r){let t=r.size[1];return[...J([-.008,-t,.008,0],-.002,.002,"#2b3f63"),...Qe(.05,.07,"#1f2320",8).map(e=>({...e,points:e.points.map(([n,i,s])=>[n,i-t-.05,s])})),...fn(30,.11,.05,.014,["#27331f","#1f2a1b","#34442a"],23,.07).map(e=>({...e,points:e.points.map(([n,i,s])=>[n,i-t-.05,s])}))]}function zs(){let r=ot([0,0,0],[0,.36,0],[[0,.05],[.12,.066],[.45,.085],[.7,.09],[.86,.075],[.95,.05],[1,.054]],(n,i)=>({colour:(n*5+i*3)%7===0?"#df9465":(n*3+i*5)%8===0?"#5f6a4e":"#eee3d2"}),14),t=77,e=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<11;n++){let i=n*2.4,s=n/11,o=[Math.cos(i)*(.05+.13*e()),.42+.22*s,Math.sin(i)*(.05+.13*e())],a=Kt([o[0],.12,o[2]]),c=Kt(ae(a,[0,1,0])),l=ae(c,a);r.push(...ot([0,.35,0],o,[[0,.003],[1,.003]],{colour:"#4a5a35"},3).filter(u=>u.points.length===4));for(let u=0;u<6;u++){let f=u/6*2*Math.PI,d=nt([c[0]*Math.cos(f),c[1]*Math.cos(f),c[2]*Math.cos(f)],l,Math.sin(f)),p=ae(a,d),m=nt(nt(o,d,.034),a,.018);r.push(...ce([o,nt(m,p,.013),nt(nt(o,d,.07),a,.006),nt(m,p,-.013)],{colour:u%2?"#f3efe4":"#e8e2d2"}))}}for(let n=0;n<5;n++)r.push(...ot([0,.35,0],[Math.cos(n*1.9)*.17,.85+.06*(n%3),Math.sin(n*1.9)*.12],[[0,.002],[1,.0015]],{colour:"#a58d5a"},3).filter(i=>i.points.length===4));return[...r,...fn(36,.17,.09,.02,["#2c3c25","#3b4d30","#23301d"],41,.38)]}function ks(){let t=(n,i,s)=>[Math.sin(n/28*2*Math.PI)*i,Math.cos(n/28*2*Math.PI)*i,s],e=[];for(let n=0;n<28;n++){let i=t(n+.5,1,0);e.push({points:[t(n,.165,0),t(n+1,.165,0),t(n+1,.16,.03),t(n,.16,.03)],facing:i,colour:"#3a2115"},{points:[t(n,.16,.03),t(n+1,.16,.03),t(n+1,.112,.018),t(n,.112,.018)],facing:[0,0,1],colour:"#4a2a1a"})}e.push({points:Array.from({length:28},(n,i)=>t(i,.113,.016)),facing:[0,0,1],colour:"#e6ddc4"});for(let n=0;n<12;n++){let i=n/12*2*Math.PI;for(let s of n%3?[-.5,.5]:[-1,0,1]){let o=i+s*.06,a=(c,l)=>[Math.sin(o)*c+Math.cos(o)*l,Math.cos(o)*c-Math.sin(o)*l,.0175];e.push({points:[a(.078,-.0022),a(.078,.0022),a(.1,.0022),a(.1,-.0022)],facing:[0,0,1],colour:"#2a2622"})}}return e}function Vs(){let r="#7e8187",t="#1d1e21",n=[...J([-.192,0,.192,.5],-.34,-.008,"#17181a")],i=[[.02,.078],[.105,.03],[.142,.1],[.25,.03],[.286,.074],[.367,.05],[.424,.036]];for(let[o,a]of i)n.push(...J([-.18,o,.18,o+a],-.01,.002,r).slice(0,5));let s=(o,a,c,l,u=t,f=.004)=>n.push(...J([o,a,c,l],0,f,u).slice(0,5));s(-.165,.035,-.05,.075),s(-.035,.035,.07,.08);for(let o=0;o<3;o++)s(.09,.034+o*.018,.165,.045+o*.018,"#4c4f55");s(-.165,.165,-.06,.212),s(-.045,.165,.07,.212),s(-.125,.183,-.1,.192,"#d8d8d2",.006),s(0,.183,.025,.192,"#d8d8d2",.006),s(.09,.19,.165,.23,"#2b2d31");for(let o=0;o<10;o++)s(-.14+o*.014,.3,-.138+o*.014,.345,"#33353a"),s(-.143+o*.014,.318+o*5%4*.005,-.135+o*.014,.324+o*5%4*.005,"#c9ccd0",.008);n.push(...ot([.045,.325,0],[.045,.325,.022],[[0,.027],[.9,.025],[1,.022]],{colour:"#2c2e32"},14));for(let o of[-.12,-.08,-.04])n.push(...ot([o,.265,0],[o,.265,.012],[[0,.007],[1,.006]],{colour:"#3a3c41"},7));s(.095,.3,.165,.345,"#a9adb3"),s(-.12,.378,.02,.408);for(let o=0;o<8;o++)s(.095+o%4*.018,.382+Math.floor(o/4)*.014,.107+o%4*.018,.391+Math.floor(o/4)*.014,"#d3d6da",.006);return s(-.12,.434,.03,.45),s(-.166,.342,-.161,.347,"#b2352c",.005),[...n,...J([-.18-.016,.47,.18+.016,.53],-.345,-.004,"#26272b")]}function Hs(){let r={finish:"pine"},t=.082,e=.84,n=.145,i=(s,o,a,c)=>ft([a-.071,s,a+.071,o],c-.12,c,{colour:"#3a3a3d"}).map(l=>l.facing[2]>.5?{...l,colour:void 0,finish:"cds"}:l);return[...ft([-t,0,-t+.012,e],-n,0,r),...ft([t-.012,0,t,e],-n,0,r),...ft([-t,e-.012,t,e],-n,0,r),...i(.01,e-.014,0,-.006),...i(e,e+.16,.006,-.01),...i(e+.16,e+.27,-.006,-.014),...i(e+.27,e+.36,.004,-.008)]}var Gs=()=>{let r=(t,e,n)=>ft(t,e-.1,e,{colour:"#1c1c1e"}).map(i=>i.facing[2]>.5?{...i,colour:void 0,finish:"videos",crop:n}:i);return[...r([-.14,0,.06,.19],0,[0,.55]),...[0,1,2].flatMap(t=>J([-.13+t*.006,.19+t*.0262,.058+t*.006,.215+t*.0262],-.1,-.004,["#c9a13b","#2f4d78","#6b2f4c","#a8a294"][t])),...r([.075,0,.14,.19],-.01,[.6,.8])]};function Ws(r){let[t,e]=r.size,n=r.count??5,i=t/2,s=.23,o=[],a={finish:"pine",grain:{across:!0}},c=e/(n-.35),l=19,u=()=>(l=l*16807%2147483647)/2147483647;for(let f=0;f<n;f++){let d=f*c;o.push(...ft([-i,d,i,d+.022],0,s,{...a,grain:{across:!0,shift:f*.17}}),...ft([-i,d-.03,i,d+.004],s-.02,s+.004,{...a,grain:{across:!0,shift:f*.31}}));for(let p=-i+.02;p<i-.08;){let m=u()<.2,x=Math.min(i-.015-p,m?.17+u()*.05:.16+u()*.24),v=m?.05+u()*.06:Math.min(c-.06,.2+u()*.05),M=s-.03-u()*.03,R=u()*(1-x/.75),b={colour:"#d9d0b8"};if(m)for(let y=0,h=d+.022;y<3&&h<d+v;y++){let g=.018+u()*.018;o.push(...J([p+u()*.01,h,p+x-u()*.015,h+g],M-.15,M,["#7a2f2a","#e3dcc8","#2b3f6b","#c39a3e","#3a5142"][Math.floor(u()*5)])),h+=g}else o.push(...ft([p,d+.022,p+x,d+.022+v],M-.15,M,b).map(y=>y.facing[2]>.5?{...y,colour:void 0,finish:"books",crop:[R,R+x/.75]}:Math.abs(y.facing[0])>.5?{...y,colour:"#4a3a33"}:y));p+=x+(u()<.25?.05:.004)}}return o}function Xs(){let r={colour:"#24262a"},t=ot([0,0,0],[0,.03,0],[[0,.045],[.4,.042],[1,.012]],r,10),e=n=>{let i=n/14,s=.02*Math.sin(i*Math.PI);return[Math.cos(i*7.5)*s,.03+i*.2,Math.sin(i*7.5)*s]};for(let n=0;n<14;n++)t.push(...ot(e(n),e(n+1),[[0,.007],[1,.007]],r,5).filter(i=>i.points.length===4));return[...t,...ot([0,.23,0],[0,.255,0],[[0,.008],[.6,.026],[1,.024]],r,10)]}var je={finish:"darkwood"};function qs(r,t,e,n=()=>e){let i=Math.max(2,Math.round((t-r)/.115)),s=(t-r)/i,o=.036,a=.009,c=[];for(let l=0;l<i;l++){let u=r+(l+.5)*s,f=n(u),d=[[u-o,.05,0],[u+o,.05,0],[u+o,f-.045,0],[u,f,0],[u-o,f-.045,0]],p={...je,grain:{shift:l*.37%1}},m=x=>d.map(v=>[v[0],v[1],x]);c.push({points:m(a),facing:[0,0,1],...p},{points:m(-a),facing:[0,0,-1],...p});for(let x of[1,2,3,4]){let v=d[x],M=d[(x+1)%5];c.push({points:[[v[0],v[1],-a],[M[0],M[1],-a],[M[0],M[1],a],[v[0],v[1],a]],facing:[M[1]-v[1],v[0]-M[0],0],...p})}}for(let l of[.2,e-.24])c.push(...ft([r,l,t,l+.07],-a-.034,-a,{...je,grain:{across:!0}}));return c}var jc=(r,t)=>ft([r-.045,0,r+.045,t],-.075,.015,je);function Ys(r){let[t,e]=r.size,n=Math.max(1,Math.round(t/1.8)),i=qs(-t/2,t/2,e);for(let s=0;s<=n;s++)i.push(...jc(-t/2+t*s/n,e+.02).map(o=>({...o,points:o.points.map(([a,c,l])=>[a,c,l-.045])})));return i}function Zs(r){let[t,e]=r.size,n=qs(.02,t,e,f=>e-.07*Math.sin((f-.02)/(t-.02)*Math.PI)),i={colour:"#1d1d1e"},s=[.05,.24,-.026],o=[t-.05,e-.2,-.026],a=Kt(nt(o,s,-1)),c=ae(a,[0,0,1]),l=.032,u=(f,d,p)=>nt(nt(f,c,d*l),[0,0,p]);n.push(xt([u(o,1,-.012),u(s,1,-.012),u(s,-1,-.012),u(o,-1,-.012)],je),xt([u(s,1,-.012),u(o,1,-.012),u(o,1,.014),u(s,1,.014)],je),xt([u(o,-1,-.012),u(s,-1,-.012),u(s,-1,.014),u(o,-1,.014)],je));for(let f of[.235,e-.205])n.push(...ft([-.02,f-.014,.3,f+.014],.009,.014,i));return n.push(...ft([t-.1,e*.62,t+.03,e*.62+.025],.009,.022,i)),n}function $s(r){let[t,e]=r.size,n=12,i=7,s=[],o=Math.abs(Math.round(r.at[0]*971+r.at[1]*577))+3,a=o,c=()=>(a=a*16807%2147483647)/2147483647,l=(p,m)=>1+.12*Math.sin(p*3+o)*Math.sin(m*4+o*.7)+.08*Math.sin(p*5-m*3+o),u=(p,m,x=1)=>{let v=p/n*2*Math.PI,M=m/i*Math.PI*.86,R=l(v,M)*x;return[Math.sin(M)*Math.cos(v)*(t/2)*R,e*(.42+.56*Math.cos(M)*R),Math.sin(M)*Math.sin(v)*(t/2)*.85*R]},f=[0,e*.42,0],d=p=>{let m=p.reduce((x,v)=>nt(x,v,1/p.length),[0,0,0]);s.push({points:p,facing:nt(m,f,-1),finish:"hedge"})};for(let p=0;p<n;p++)for(let m=0;m<i;m++)d(m?[u(p,m),u(p+1,m),u(p+1,m+1),u(p,m+1)]:[u(0,0),u(p,1),u(p+1,1)]);for(let p=0;p<90;p++){let m=u(c()*n,.3+c()*(i-1.2),.97),x=Kt(nt(m,f,-1)),v=Kt(ae(x,[c()-.5,c(),c()-.5])),M=.05+.05*c(),R=nt(nt(m,x,M),[0,.02,0]),b=["#4d5f2b","#3e5024","#5c6e34","#46582a"][p%4];s.push(...ce([nt(m,v,-.02),nt(nt(m,x,M*.55),v,.026),R,nt(nt(m,x,M*.55),v,-.026)],{colour:b}))}return s}var bi={finish:"teak"};function Fn(r,t,e,n,i=n){let s=0;r.forEach((a,c)=>{let l=r[(c+1)%r.length];s+=a[0]*l[1]-l[0]*a[1]});let o=s>0?r:[...r].reverse();return[{points:o.map(([a,c])=>[a,c,e]),facing:[0,0,1],...n},{points:o.map(([a,c])=>[a,c,t]),facing:[0,0,-1],...n},...o.map((a,c)=>{let l=o[(c+1)%o.length];return{points:[[a[0],a[1],t],[l[0],l[1],t],[l[0],l[1],e],[a[0],a[1],e]],facing:[l[1]-a[1],a[0]-l[0],0],...i}})]}var ge=(r,t,e,n,i=n)=>Fn(r.map(([s,o])=>[s,-o]),t,e,n,i).map(s=>({...s,points:s.points.map(([o,a,c])=>[o,c,-a]),facing:[s.facing[0],s.facing[2],-s.facing[1]]}));function Ks(r){let t=r.size?.[0]??1,e=.34,n=.47,i=.018,s="#1b1b1c",o="#4b4c4e",a=[],c=(g,_,w,S)=>ft(g,_,w,S);a.push(...c([-e,i,e,n],-.3,-.018,bi).filter(g=>g.facing[2]<.5).map(g=>({...g,grain:{across:Math.abs(g.facing[2])<.5}}))),a.push(...Nt(-.3,-.4,[-e+.03,.03,e-.03,n-.03],[-.24,.05,.2,n-.11],"#26231f").slice(0,4),...Nt(-.4,-.45,[-.24,.05,.2,n-.11],[-.2,.08,.14,n-.17],"#1f1d1a"));let l=.012,u=[[-e-.004,i-.004,e+.004,i+l],[-e-.004,n-l,e+.004,n+.004],[-e-.004,i+l,-e+l,n-l],[e-l,i+l,e+.004,n-l]];for(let g of u)a.push(...J(g,-.022,.006,o));let f=[-.312,.142],d=[.05,.43],p=(g,_,w)=>{let[S,L,E,D]=[f[0]+g,f[1]-g,d[0]+g,d[1]-g],I=[];for(let[O,T,P]of[[L-_,E+_,-1],[L-_,D-_,0],[S+_,D-_,1],[S+_,E+_,2]])for(let A=0;A<=4;A++){let U=(P+A/4)*(Math.PI/2);I.push([O+Math.cos(U)*_,T+Math.sin(U)*_,w])}return I},m=p(0,.035,-.003),x=p(.006,.033,.002),v=p(.028,.036,-.012),M=(g,_)=>a.push({points:g,facing:[0,0,1],...bi,grain:{across:!0,shift:_}}),R=-.004,b=(g,_,w,S)=>[[g,_,R],[w,_,R],[w,S,R],[g,S,R]];M(b(-e+l,i+l,e-l,d[0]),.3),M(b(-e+l,d[1],e-l,n-l),.3),M(b(-e+l,d[0],f[0],d[1]),.3),M(b(f[1],d[0],e-l,d[1]),.3),[[f[1],d[0]],[f[1],d[1]],[f[0],d[1]],[f[0],d[0]]].forEach(([g,_],w)=>M([[g,_,R],...m.slice(w*5,w*5+5).map(S=>[S[0],S[1],R])],.3));for(let g=0;g<m.length;g++){let _=(g+1)%m.length;a.push(xt([m[g],m[_],x[_],x[g]],{colour:s}),xt([x[g],x[_],v[_],v[g]],{colour:"#232324"}))}a.push({points:v.map(g=>nt(g,[0,0,.001])),facing:[0,0,1],finish:"crt"});let y=[.168,.314],h=(g,_,w,S=-.004)=>a.push(...J(g,S,_,w).slice(0,5));h([y[0],.262,y[1],.436],.002,s);for(let g=0;g<8;g++){let _=y[0]+.012+g*.0158;h([_,.394,_+.0115,.418],.007,"#2f2f31"),h([_+.004,.424,_+.007,.427],.0026,"#cfcdc4")}h([y[0]+.01,.352,y[1]-.01,.378],.0035,"#262628"),h([y[0]+.05,.363,y[0]+.096,.3665],.0042,"#a9a79d");for(let g=0;g<4;g++){let _=y[0]+.024+g*.0328;a.push(...ot([_,.319,0],[_,.319,.018],[[0,.0115],[.2,.0108],[1,.0092]],{colour:"#2c2c2e"},12)),h([_-.001,.32,_+.001,.329],.0192,"#d8d6cd",.017)}h([y[0]+.052,.272,y[0]+.094,.291],.0055,"#303032"),h([y[0]+.071,.28,y[0]+.075,.284],.0062,"#e6e4da"),h([y[0],.052,y[1],.254],-5e-4,"#4a2d1b");for(let g=0;g<20;g++){let _=.056+g*.0099;a.push(...ft([y[0]+.004,_,y[1]-.004,_+.0058],-5e-4,.004,{...bi,grain:{across:!0,shift:g*.13}}).slice(0,5))}return a.push(...J([-e+.05,0,e-.05,i],-.26,-.05,"#1c1a18")),a.map(g=>({...g,points:g.points.map(([_,w,S])=>[_*t,w*t,S*t])}))}function Qs(r){let[t,e]=r.size,n=t/2,i=e/2,s={finish:"stained"},o=[],a=.75,c=.13,l=.016,u=[[0,a],[l*.75,a-l*.3],[l,a-l],[l,a-.034],[l*.6,a-.044],[-.05,a-.045]],f=([y,h])=>[[-n-y+l,h,-i-y+l],[n+y-l,h,-i-y+l],[n+y-l,h,i+y-l],[-n-y+l,h,i+y-l]];for(let y=0;y+1<u.length;y++){let h=f(u[y]),g=f(u[y+1]);for(let _=0;_<4;_++){let w=(_+1)%4,S=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]][_];o.push({points:[h[_],h[w],g[w],g[_]],facing:[S[0],y<2?.8-y*.4:y>2?-1:0,S[2]],...s,grain:{across:_%2===0,shift:_*.2}})}}let d=n-l,p=i-l,m=(y,h,g,_,w)=>o.push({points:[[y,a,h],[g,a,h],[g,a,_],[y,a,_]],facing:[0,1,0],...s,grain:w});m(-d,-p,d,-p+c,{across:!0,shift:.1}),m(-d,p-c,d,p,{across:!0,shift:.52});let x=4;for(let y=0;y<x;y++)m(-d+y*2*d/x,-p+c,-d+(y+1)*2*d/x,p-c,{shift:y*.23});o.push({points:f(u[5]).map(y=>[y[0],a-.045,y[2]]),facing:[0,-1,0],...s});let v=[[.17,a-.045],[.168,.665],[.13,.63],[.105,.585],[.11,.54],[.14,.505],[.155,.45],[.15,.39],[.125,.34],[.12,.3],[.135,.265],[.125,.225],[.112,.18],[.12,.13],[.15,.085]],M=[...v,...[...v].reverse().map(([y,h])=>[-y,h])],R=Math.min(.31,n-.04),b=[[-R,0],[-R+.07,0],[-R+.1,.018],[R-.1,.018],[R-.07,0],[R,0],[R+.004,.035],[R-.03,.058],[R-.1,.068],[.15,.088],[-.15,.088],[-R+.1,.068],[-R+.03,.058],[-R-.004,.035]];for(let y of[-1,1]){let h=y*(i-.22);o.push(...Fn(M,h-.02,h+.02,s),...Fn(b,h-.036,h+.036,{...s,grain:{across:!0}}),...ft([-.27,a-.075,.27,a-.045],h-.03,h+.03,{...s,grain:{across:!0}})),o.push(...ft([-.019,.37,.019,.46],Math.min(h,h+y*.075),Math.max(h,h+y*.075),s),...ft([-.009,.345,.009,.5],h+y*.036-.013,h+y*.036+.013,s))}return o.push(...ft([-.015,.36,.015,.47],-i+.24,i-.24,s)),o}var el=(r,t=4)=>Math.max(0,1-Math.abs(r)**t)**.5;function On(r,t,e,n,i,s,o){let c=[],l=Array.from({length:7},(x,v)=>Math.sin((v/6*2-1)*(Math.PI/2))),u=Math.cos(i),f=Math.sin(i),d=Math.cos(s),p=Math.sin(s),m=(x,v,M)=>{let R=l[x],b=l[v],y=1-.07*(1-Math.abs(R)*Math.abs(b))*Math.max(Math.abs(R),Math.abs(b)),h=n*((1-R**4)*(1-b**4))**.5*M*(1+.06*Math.sin(R*5+b*3+r[0]*9)),g=R*t*y,_=b*e*y,w=g*d-_*p,S=g*p+_*d;return[r[0]+w,r[1]+S*u+h*f,r[2]-S*f+h*u]};for(let x=0;x<6;x++)for(let v=0;v<6;v++)for(let M of[1,-1]){let R=[m(x,v,M),m(x+1,v,M),m(x+1,v+1,M),m(x,v+1,M)];c.push(xt(M>0?R:R.reverse(),{colour:o}))}return c}var Mi=(r,t,e=.56,n=.05)=>(i,s,o,a,c)=>{let l=[],u=r-.045,f=t-.06,d=[.03,.065,.11,c],p=Array.from({length:13},(y,h)=>-u+h/12*2*u),m=[...[...d].reverse().map(y=>-u-y),...p,...d.map(y=>u+y)],x=Math.max(2,Math.round((Math.min(o,f)-s)/.115)),v=[...Array.from({length:x+1},(y,h)=>s+h/x*(Math.min(o,f)-s)),...o>f?d.map(y=>f+y):[]],M=y=>y<.07?y*y/.14:y-.035,R=y=>.066*(1-Math.exp(-y/.035)),b=(y,h)=>{let g=Math.max(0,Math.abs(y)-u),_=Math.max(0,h-f),w=Math.hypot(g,_)>0?Math.max(g,_):0,S=Math.min(1,Math.abs(y)/u),L=g>0&&_>0?.74:1,E=n*el(S,2.5)+(.006*Math.sin(h*9+y*5)+.005*Math.sin(y*14-h*5))*(1-S**4),D=.007*Math.sin((g>0?h:y)*17)*Math.min(1,w/.1);return[Math.sign(y)*(Math.min(Math.abs(y),u)+(R(g)+(g>0?D:0)+i*Math.min(1,g/.05))*L),e+E+i-M(w),Math.min(h,f)+(R(_)+(_>0?D:0)+i*Math.min(1,_/.05))*L]};for(let y=0;y+1<m.length;y++)for(let h=0;h+1<v.length;h++)l.push(xt([b(m[y],v[h+1]),b(m[y+1],v[h+1]),b(m[y+1],v[h]),b(m[y],v[h])],{colour:a}));return l.map(y=>({...y,split:!0}))};function js(r){let n=[],i={colour:r.colour??"#ab9478"},s={colour:"#9c866b"},o=b=>{let y=Math.abs(b);return y>.86?1.02-((y-.86)/.14)**2*.09:1.03+.17*Math.max(0,Math.cos(y/.8*(Math.PI/2)))**1.15},a=26,c=.7+.03,l=(b,y)=>[[-c+b,.2,y],[c-b,.2,y],...Array.from({length:a+1},(h,g)=>{let _=1-2*g/a;return[_*(c-b),o(_)-b,y]})],u=l(0,.012),f=l(0,.075),d=l(.014,.092),p=l(.034,.092),m=l(.045,.078),x=(b,y,h)=>{for(let g=1;g<b.length;g++){let _=(g+1)%b.length;n.push(xt([b[g],b[_],y[_],y[g]],h))}};x(u,f,i),x(f,d,s),x(d,p,s),x(p,m,s),n.push({points:m,facing:[0,0,1],...i});let v=.06,M=[[-.7,.09],[.7,.09],[.7,2.02-v],[.7-v*.3,2.02-v*.3],[.7-v,2.02],[-.7+v,2.02],[-.7+v*.3,2.02-v*.3],[-.7,2.02-v]];n.push(...ge(M,.13,.37,i));for(let[b,y]of[[-1,.16],[1,.16],[-1,2.02-.12],[1,2.02-.12]])n.push(...ot([b*(.7-.1),0,y],[b*(.7-.1),.13,y],[[0,.014],[.6,.023],[1,.026]],{finish:"pine"},8));n.push(...ge([[-.7+.02,.1],[.7-.02,.1],[.7-.02,2.02-.04],[-.7+.02,2.02-.04]],.37,.52,{colour:"#ecebe7"}));let R=(...b)=>n.push(...Mi(.7,2.02)(...b));R(0,.5,2.02+.1,"#e9e9e8",.19),R(.026,.48,.76,"#a4a8ad",.17),R(.024,1.4,1.84,"#7f848b",.24);for(let b of[-1,1])n.push(...On([b*.35,.69,.19],.34,.215,.085,.42,b*.03,"#9da1a7"),...On([b*.34,.655,.35],.33,.2,.08,.85,-b*.05,"#efefed"));return n}function tr(r){let t=(r.size?.[0]??.86)/2,e=r.size?.[1]??1.92,n={finish:"pine"},i=[],s={colour:"#d9d4c8"},o=r.colour??"#3d5a9c";for(let l of[-1,1])i.push(...ft([l>0?t-.05:-t,0,l>0?t:-t+.05,.86],0,.045,n));let a={...n,grain:{across:!0}};i.push(...ft([-t+.05,.74,t-.05,.83],.008,.036,a),...ft([-t+.05,.36,t-.05,.45],.008,.036,a));for(let l=0;l<6;l++){let u=-t+.05+(l+.5)/6*(2*t-.1);i.push(...ft([u-.018,.45,u+.018,.74],.014,.03,n))}i.push(...ge([[-t+.01,.05],[t-.01,.05],[t-.01,e-.02],[-t+.01,e-.02]],.06,.33,s),...ge([[-t+.03,.05],[t-.03,.05],[t-.03,e-.055],[-t+.03,e-.055]],.33,.48,{colour:"#ecebe7"}));for(let l of[-1,1])for(let u of[.2,e-.16])i.push(...ot([l*(t-.08),0,u],[l*(t-.08),.06,u],[[0,.02],[1,.022]],{colour:"#2a2927"},8));let c=Mi(t-.012,e-.02,.515,.045);return[...i,...c(0,.645,e+.1,o,.2),...c(.022,.44,.66,"#eceae4",.14),...On([0,.6,.25],.32,.2,.075,1.15,.02,"#f0eee9")]}function er(r){let[t,e]=r.size??[1.98,.92],n=t/2,i={colour:"#1c1c1f"},s=[],o=1.72,a=.019,c=.03,l=e-.03,u=r.colour??"#33488f",f=.36,d=1.28,p=(b,y,h=a,g=7)=>s.push(...ot(b,y,[[0,h],[1,h]],i,g));for(let b of[-1,1]){let y=b*(n-a);for(let g of[c,l])p([y,0,g],[y,o-.09,g]),s.push(...ot([y,0,g],[y,.03,g],[[0,.024],[1,.024]],i,7));let h=[[y,o-.09,c],[y,o-.03,c+.025],[y,o,c+.09],[y,o,l-.09],[y,o-.03,l-.025],[y,o-.09,l]];for(let g=0;g+1<h.length;g++)p(h[g],h[g+1]);for(let[g,_]of[[f-.03,.76],[d-.03,o]]){p([y,g,c],[y,g,l],.014,6),_<o&&p([y,_,c],[y,_,l],.014,6);for(let w=1;w<6;w++){let S=c+(l-c)*w/6;p([y,g,S],[y,_,S],.008,5)}}}for(let b of[f,d]){for(let y of[c,l])s.push(...ft([-n+a,b-.05,n-a,b],y-.012,y+.012,i));for(let y=1;y<12;y++){let h=-n+t*y/12;s.push(...ft([h-.012,b-.022,h+.012,b-.014],c,l,i))}}let m=n-.5;p([-n+a,d+.3,c],[n-a,d+.3,c],.012,6),p([-n+a,d+.3,l],[m,d+.3,l],.014,6),p([m,d,l],[m,d+.3,l],.014,6);for(let b=1;b<7;b++){let y=-n+(m+n)*b/7;p([y,d,l],[y,d+.3,l],.007,5)}for(let b of[m+.06,n-.09])p([b,0,l+.05],[b,d+.22,l+.035],.014,6),p([b,d+.22,l+.035],[b,d+.22,l-.02],.014,6);for(let b=0;b<4;b++)p([m+.06,.28+b*.27,l+.047],[n-.09,.28+b*.27,l+.047],.012,6);let x=e/2-.05,v=t-.09,M=(b,y)=>({...b,points:b.points.map(([h,g,_])=>[_-v/2,g+y,-h+e/2]),facing:[b.facing[2],b.facing[1],-b.facing[0]]}),R=Mi(x-.008,v,.155,.04);for(let b of[f,d])for(let y of[...ge([[-x+.025,0],[x-.025,0],[x-.025,v-.035],[-x+.025,v-.035]],0,.125,{colour:"#e6e4de"}),...R(0,.605,v+.03,u,.125),...R(.018,.42,.62,"#eceae4",.12),...On([0,.21,.23],.3,.19,.065,1.3,.03,"#f0eee9")])s.push(M(y,b));return s}function nr(r){let[t,e]=r.size,n=r.colour??"#eceae4";return[...J([-t/2,-.012,t/2,.016],e-.012,e+.012,n),...[-1,-.33,.33,1].flatMap(i=>J([i*(t/2-.05)-.012,-.004,i*(t/2-.05)+.012,.022],0,e-.012,n))]}function ir(r){let[t,e]=r.size,n=r.count??3,i=t/n,s=r.colour??"#ece9e1",o=r.colour?Ke(s,.95):"#e2dfd6",a=r.colour?Ke(s,.6):"#8d8a82",c=[];c.push(...J([-t/2,0,t/2,.07],0,.004,o),...J([-t/2,e-.075,t/2,e],0,.03,o),...Nt(.045,.03,[-t/2,e-.03,t/2,e],[-t/2,e-.045,t/2,e],o).slice(0,5));for(let l=0;l<n;l++){let u=-t/2+l*i;c.push(...J([u,.07,u+.028,e-.075],0,.016,o),...J([u+i-.028,.07,u+i,e-.075],0,.016,o));let f=(i-.056-.009)/2;for(let d of[0,1]){let p=u+.031+d*(f+.003),m=p+f,x=.076,v=e-.081,M=.075,R=x+(v-x)*.36;c.push(...J([p-.002,x-.002,m+.002,v+.002],0,.002,a).slice(4,5));let b=.022,y=[[p,x,p+M,v],[m-M,x,m,v],[p+M,x,m-M,x+M*1.2],[p+M,v-M,m-M,v],[p+M,R,m-M,R+M]];for(let _ of y)c.push(...J(_,.004,b,s).slice(0,5));for(let[_,w]of[[x+M*1.2,R],[R+M,v-M]]){let S=[p+M,_,m-M,w],L=[p+M+.012,_+.012,m-M-.012,w-.012],E=[p+M+.045,_+.045,m-M-.045,w-.045],D=(P,A)=>[[P[0],P[1],A],[P[2],P[1],A],[P[2],P[3],A],[P[0],P[3],A]],I=D(S,b),O=D(L,b-.012),T=D(E,b-.003);for(let P=0;P<4;P++){let A=(P+1)%4;c.push(xt([I[P],I[A],O[A],O[P]],{colour:o}),xt([O[P],O[A],T[A],T[P]],{colour:s}))}c.push(xt(T,{colour:s}))}let h=d?p+.036:m-.036,g=1.02;c.push(...ot([h,g,b],[h,g,b+.032],[[0,.007],[.4,.006],[.6,.014],[.85,.015],[1,.008]],{colour:"#b1914c"},10))}}return c}function sr(r){let t=r.size[0],e=5,n=[...ft([-t/2,-.045,t/2,.045],0,.018,{finish:"pine",grain:{across:!0}})],i={colour:"#b1914c"},s=a=>-t/2+(a+.5)/e*t;for(let a=0;a<e;a++)n.push(...ot([s(a),.01,.018],[s(a),.018,.075],[[0,.007],[1,.005]],i,6),...ot([s(a),.018,.075],[s(a),.045,.085],[[0,.006],[1,.009]],i,6));let o=[[[0,1.06,.36,.17,"#2b3040",!1],[1,.74,.34,.2,"#7a2530",!0],[3,1.12,.38,.16,"#8a7355",!1],[4,.6,.3,.19,"#2f5a46",!0]],[[0,.56,.3,.2,"#c3a02e",!0],[1,1,.36,.16,"#26262a",!1],[2,.78,.35,.19,"#35548c",!0],[4,1.08,.37,.16,"#5b4a3c",!1]]];for(let[a,c,l,u,f,d]of o[(r.count??0)%2]){let p=s(a),m=12,x=Ke(f,.82),v=a*1.7+c*5,M=[[.03,.1,.35],[-.03,.24,.6],[-.1,.72,.85],[-.2,.9,1],[-.45*c,.88,1],[-.75*c,.94,.95],[-c,1,.9]],R=(b,y)=>{let[h,g,_]=M[y],w=b/m*2*Math.PI,S=1+(y>2?.13*(y-2)*.35:0)*Math.sin(w*5+v+y*.3);return[p+Math.cos(w)*(l/2)*g*S*.82,h+(y===M.length-1?.012*Math.sin(w*3+v):0),.024+u/2*(1+Math.sin(w)*_*(Math.sin(w)<0?.98:S))]};for(let b=0;b+1<M.length;b++)for(let y=0;y<m;y++){let h=[R(y,b),R(y+1,b),R(y+1,b+1),R(y,b+1)],g=h.reduce((_,w)=>nt(_,w,.25),[0,0,0]);n.push({points:h,facing:[g[0]-p,.02,g[2]-.024-u/2],colour:f,split:!0})}n.push({points:Array.from({length:m},(b,y)=>R(y,M.length-1)),facing:[0,-1,0],colour:x,split:!1});for(let b of[-1,1]){let y=[p+b*l*.33,-.12,.024+u*.55],h=[p+b*l*.41,-.12-c*.5,.024+u*.72];n.push(...ot(y,h,[[0,.05],[.12,.056],[.6,.05],[.94,.042],[1,.044]],{colour:x},8))}d&&n.push(...ot([p,0,.03+u*.75],[p,-.2,.05+u*.95],[[0,.05],[.3,.085],[.7,.07],[1,.02]],{colour:x},9)),n.push(...ft([p-.006,-c+.03,p+.006,-.12],.024+u*.96,.024+u*1.02,{colour:Ke(f,.55)}))}return n}var Ue={finish:"beech"},Fe="#d6cfba",Xt="#c4bca6",Ne="#8d8877",rr={w:.94,top:.745,part:.2},Js=(r,t,e,n,i)=>{let o=r/2,a=[[-o,t]],c=l=>e+n*Math.cos(l/o*(Math.PI/2));for(let l=0;l<=12;l++){let u=-o+l/12*r,f=o-Math.abs(u),d=f<i?1-Math.sqrt(1-((i-f)/i)**2):0;a.push([u,c(u)-d*i])}return a.push([o,t]),a};function or(){let{w:r,top:t,part:e}=rr,n=r/2,i=[],s=.018,o=(T,P,A,U,N=Ue)=>{let z=Array.from({length:9},(G,B)=>P+(A-P)*B/8),C=[[.004,A],[.004,P],...z.map(G=>[U(G),G])];return Fn(C,T-s/2,T+s/2,N).map(G=>({...G,points:G.points.map(([B,X,W])=>[W,X,B]),facing:[G.facing[2],G.facing[1],G.facing[0]]}))};i.push(...ge(Js(r,.004,.5,.075,.09),t-.024,t,{...Ue,grain:{across:!0}}));let a=T=>.44-.11*Math.sin(T/(t-.024)*Math.PI);for(let T of[-n+.02,n-.02])i.push(...o(T,0,t-.024,a));i.push(...o(e,.06,t-.024,T=>a(T)-.02),...ft([-n+.03,.24,n-.03,t-.024],.004,.018,Ue)),i.push(...ge([[e,.01],[n-.02,.01],[n-.02,.4],[e,.4]],.06,.078,{...Ue,grain:{across:!0}}));let c=T=>.27-.09*Math.sin((T-t)/.5*Math.PI);for(let T of[-n+.03,n-.03])i.push(...o(T,t,t+.5,c));i.push(...ge(Js(r,.004,.23,.05,.1),t+.5,t+.52,{...Ue,grain:{across:!0}}),...ft([-n+.03,t+.36,n-.03,t+.5],.004,.018,{...Ue,grain:{across:!0}}));let l=t+.052,u=.4,f=.235,d=.385,p=(T,P,A,U)=>i.push(...J(T,P,A,U).slice(0,5));i.push(...ot([0,t,u-.16],[0,t+.03,u-.16],[[0,.125],[.5,.122],[1,.1]],{colour:Xt},18),...ot([0,t+.03,u-.16],[0,l,u-.16],[[0,.06],[1,.08]],{colour:Ne},12));let m=(T,P,A,U,N,z=!1)=>i.push(...Nt(T,P,A,U,N,z));m(u,u-.012,[-f+.01,l+.01,f-.01,l+d-.01],[-f,l,f,l+d],Fe),m(u-.012,u-.1,[-f,l,f,l+d],[-f,l,f,l+d],Fe),m(u-.1,u-.33,[-f+.02,l+.015,f-.02,l+d-.012],[-.15,l+.05,.15,l+d-.09],Xt),m(u-.33,u-.38,[-.15,l+.05,.15,l+d-.09],[-.12,l+.08,.12,l+d-.13],Xt,!0);for(let T of[-1,1])i.push(...ft([T>0?f-.02:-f,l,T>0?f:-f+.02,l+d],u-.1,u-.099,{colour:Xt}).slice(5,6));let x=.166,v=l+.075,M=l+d-.032,R=u,b=f-.01,y=l+.01,h=l+d-.01,g=T=>i.push(xt([[T[0],T[1],R],[T[2],T[1],R],[T[2],T[3],R],[T[0],T[3],R]],{colour:Fe}));g([-b,y,b,v]),g([-b,M,b,h]),g([-b,v,-x,M]),g([x,v,b,M]);let _=[[-x,v,R],[x,v,R],[x,M,R],[-x,M,R]],w=[[-x+.014,v+.013,R-.016],[x-.014,v+.013,R-.016],[x-.014,M-.013,R-.016],[-x+.014,M-.013,R-.016]];for(let T=0;T<4;T++){let P=(T+1)%4;i.push(xt([_[T],_[P],w[P],w[T]],{colour:Xt}))}i.push(xt(w,{finish:"desktop"}));for(let T of[-1,1])for(let P=0;P<17;P++){let A=v+.012+P*.0145;p([T*.196-.017,A,T*.196+.017,A+.0062],R,R+.0012,Ne)}for(let T=0;T<4;T++)p([-.045+T*.021,l+.034,-.031+T*.021,l+.041],R,R+.004,Xt);i.push(...ot([.075,l+.038,R],[.075,l+.038,R+.008],[[0,.011],[1,.01]],{colour:Xt},12),...J([.101,l+.036,.107,l+.04],R,R+.002,"#3f7a3a").slice(0,5).map(T=>({...T,glow:["#5dff6a",.8]})));let S=(e+n-.02)/2-0,L=.078,E=.092,D=.42,I=.4;i.push(...J([S-E,L,S+E,L+D],.03,I-.02,Xt),...Nt(I,I-.02,[S-E+.006,L+.006,S+E-.006,L+D-.006],[S-E,L,S+E,L+D],Fe).slice(0,5));let O=(T,P)=>p([S-E+.014,L+T,S+E-.014,L+T+P],I,I+.003,Xt);O(.355,.042),O(.307,.042),O(.268,.03),p([S-.06,L+.383,S+.06,L+.386],I+.003,I+.0036,Ne),p([S+.045,L+.362,S+.062,L+.368],I+.003,I+.006,Ne),p([S-.045,L+.281,S+.045,L+.2855],I+.003,I+.0036,"#3a3830"),p([S+.032,L+.271,S+.046,L+.278],I+.003,I+.006,Xt),i.push(...ot([S,L+.215,I],[S,L+.215,I+.007],[[0,.015],[1,.013]],{colour:Xt},14));for(let[T,P]of[[-1,"#5dff6a"],[1,"#ffb13d"]])i.push(...J([S+T*.03-.004,L+.213,S+T*.03+.004,L+.217],I,I+.002,"#5a6a4a").slice(0,5).map(A=>({...A,glow:[P,.7]})));for(let T=0;T<9;T++)p([S-.055,L+.03+T*.013,S+.055,L+.035+T*.013],I,I+8e-4,Ne);return i}function ar(){let{w:r,top:t,part:e}=rr,n=-r/2+.034,i=e-.014,s=t-.115,o=[],a=.4;o.push(...ge([[n,.06],[i,.06],[i,a-.02],[i-.02,a],[n+.02,a],[n,a-.02]],s-.016,s,{...Ue,grain:{across:!0}}));for(let h of[n-.006,i-.002])o.push(...J([h,s-.012,h+.008,s+.012],.06,a-.03,"#7d8084"));let c=n+.03,l=.42,u=a-.03,f=u-.155,d=h=>s+.014+(u-h)/.155*.016,p=[[c,d(u),u],[c+l,d(u),u],[c+l,d(f),f],[c,d(f),f]],m=p.map(([h,,g])=>[h,s+.001,g]);o.push(xt(p,{colour:Fe}));for(let h=0;h<4;h++){let g=(h+1)%4;o.push(xt([m[h],m[g],p[g],p[h]],{colour:Xt}))}let x=(h,g,_,w,S,L,E="#e4dfcf")=>{for(let D=0;D<L;D++)for(let I=0;I<S;I++){let T=c+h+(g-h)*I/S+.0018,P=c+h+(g-h)*(I+1)/S-.0018,A=f+_+(w-_)*D/L+.0018,U=f+_+(w-_)*(D+1)/L-.0018,N=.007,z=.002,C=[[T+z,d(U)+N,U-z],[P-z,d(U)+N,U-z],[P-z,d(A)+N,A+z],[T+z,d(A)+N,A+z]],G=[[T,d(U),U],[P,d(U),U],[P,d(A),A],[T,d(A),A]];o.push(xt(C,{colour:E}));for(let B=0;B<4;B++){let X=(B+1)%4;o.push(xt([G[B],G[X],C[X],C[B]],{colour:Ne}))}}};x(.012,.27,.012,.024,12,1,"#cfc8b4"),x(.012,.27,.034,.106,14,4),x(.012,.07,.106,.124,3,1,"#cfc8b4"),x(.07,.205,.106,.124,1,1),x(.205,.27,.106,.124,3,1,"#cfc8b4"),x(.279,.325,.034,.07,3,2,"#cfc8b4"),x(.279,.325,.106,.124,3,1,"#cfc8b4"),x(.334,.408,.034,.124,4,5);let v=i-.085,M=u-.075;o.push(...J([v-.075,s,v+.07,s+.004],M-.085,M+.085,"#2d3552"));let R=10,b=(h,g,_)=>{let w=h/R*2*Math.PI;return[v+Math.cos(w)*.03*g,s+.004+_,M+Math.sin(w)*.052*g]},y=[[1,0],[1,.012],[.78,.026],[.4,.033]];for(let h=0;h+1<y.length;h++)for(let g=0;g<R;g++)o.push(xt([b(g+1,...y[h]),b(g,...y[h]),b(g,...y[h+1]),b(g+1,...y[h+1])],{colour:Fe}));return o.push(xt(Array.from({length:R},(h,g)=>b(R-g,...y[3])),{colour:Fe}),...J([v-.0012,s+.02,v+.0012,s+.0335],M-.045,M-.012,Ne)),o.push(...ce([[v-.002,s+.012,M-.05],[v+.002,s+.012,M-.05],[v+.004,s+.006,.07],[v,s+.006,.07]],{colour:Xt})),o}function cr(r){let t={colour:r.colour??"#2a3047"},e={colour:"#1d1d1f"},n=[],i=16;for(let o=0;o<5;o++){let a=o/5*2*Math.PI+.3,c=[Math.cos(a),0,Math.sin(a)],l=[c[0]*.26,.062,c[2]*.26];n.push(...ot([c[0]*.03,.1,c[2]*.03],l,[[0,.024],[1,.014]],e,5));let u=[-c[2],0,c[0]];n.push(...ot(nt([l[0],.027,l[2]],u,-.022),nt([l[0],.027,l[2]],u,.022),[[0,.02],[.1,.027],[.9,.027],[1,.02]],e,10))}n.push(...ot([0,.08,0],[0,.42,0],[[0,.04],[.3,.036],[.31,.024],[1,.022]],e,10),...J([-.1,.41,.1,.432],-.12,.1,"#1d1d1f"));let s=o=>{let a=[[.9,0],[1,.3],[1,.62],[.9,.9],[.55,1]],c=(f,[d,p])=>{let m=f/i*2*Math.PI,x=Math.cos(m),v=Math.sin(m),M=d/(Math.abs(x)**5+Math.abs(v)**5)**.2;return o(x*M,v*M,p)},l=o(0,0,.5),u=f=>{let d=xt(f,t),p=f.reduce((x,v)=>nt(x,v,1/f.length),[0,0,0]),m=Kt(nt(p,l,-1));n.push(d.facing[0]*m[0]+d.facing[1]*m[1]+d.facing[2]*m[2]>0?d:xt([...f].reverse(),t))};for(let f=0;f+1<a.length;f++)for(let d=0;d<i;d++)u([c(d,a[f]),c(d+1,a[f]),c(d+1,a[f+1]),c(d,a[f+1])]);u(Array.from({length:i},(f,d)=>c(d,a[0]))),u(Array.from({length:i},(f,d)=>c(d,a[4])))};return s((o,a,c)=>[o*.215,.43+c*.07-Math.max(0,a)**3*.02,.01+a*.205]),s((o,a,c)=>[o*.19,.79+a*.13,-.215-o*o*-.03-a*.02+c*.05]),n.push(...ot([0,.42,-.1],[0,.44,-.235],[[0,.014],[1,.014]],e,6),...ot([0,.43,-.235],[0,.8,-.225],[[0,.016],[1,.014]],e,6)),n}function Nt(r,t,e,n,i,s=!0){let o=([f,d,p,m],x)=>[[f,d,x],[p,d,x],[p,m,x],[f,m,x]],a=o(e,r),c=o(n,t),u=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]].map((f,d)=>({points:[a[d],a[(d+1)%4],c[(d+1)%4],c[d]],facing:f,colour:i}));return s?[...u,{points:a,facing:[0,0,1],colour:i},{points:c,facing:[0,0,-1],colour:i}]:u}function il(r){let t="#2f2d2c",e="#232221",s={x:.213,y0:.112,y1:.432},o=-.014,a=[{points:[[-.265,.012,0],[.265,.012,0],[.265,s.y0,0],[-.265,s.y0,0]],facing:[0,0,1],colour:e},{points:[[-.265,s.y1,0],[.265,s.y1,0],[.265,.455,0],[-.265,.455,0]],facing:[0,0,1],colour:e},{points:[[-.265,s.y0,0],[-s.x,s.y0,0],[-s.x,s.y1,0],[-.265,s.y1,0]],facing:[0,0,1],colour:e},{points:[[s.x,s.y0,0],[.265,s.y0,0],[.265,s.y1,0],[s.x,s.y1,0]],facing:[0,0,1],colour:e},{points:[[-s.x,s.y0,0],[s.x,s.y0,0],[s.x-.012,s.y0+.01,o],[-s.x+.012,s.y0+.01,o]],facing:[0,1,1],colour:t},{points:[[-s.x,s.y1,0],[s.x,s.y1,0],[s.x-.012,s.y1-.01,o],[-s.x+.012,s.y1-.01,o]],facing:[0,-1,1],colour:t},{points:[[-s.x,s.y0,0],[-s.x,s.y1,0],[-s.x+.012,s.y1-.01,o],[-s.x+.012,s.y0+.01,o]],facing:[1,0,1],colour:t},{points:[[s.x,s.y0,0],[s.x,s.y1,0],[s.x-.012,s.y1-.01,o],[s.x-.012,s.y0+.01,o]],facing:[-1,0,1],colour:t},{points:[[-s.x+.012,s.y0+.01,o],[s.x-.012,s.y0+.01,o],[s.x-.012,s.y1-.01,o],[-s.x+.012,s.y1-.01,o]],facing:[0,0,1],finish:"crt"}],c=(d,p,m,x,v,M)=>Nt(v,0,[d,p,m,x],[d,p,m,x],M).slice(0,5),l=[-1,1].flatMap(d=>Array.from({length:5},(p,m)=>c(d*.235-.02,.034+m*.013,d*.235+.02,.039+m*.013,.003,"#454240"))).flat(),u=Array.from({length:5},(d,p)=>c(.02+p*.026,.052,.038+p*.026,.06,.004,"#56524e")).flat(),f=r.size?.[0]??1;return[...a,...Nt(0,-.15,[-.265,.012,.265,.455],[-.265,.012,.265,.455],t,!1),...Nt(-.15,-.4,[-.265,.012,.265,.455],[-.17,.03,.17,.36],t),...Nt(-.4,-.45,[-.11,.06,.11,.26],[-.09,.07,.09,.24],e),...Nt(-.02,-.34,[-.2,0,.2,.012],[-.15,0,.15,.012],e),...l,...u,...c(-.155,.05,-.105,.064,.005,"#4a4643"),...c(-.085,.054,-.079,.06,.003,"#8c2f26")].map(d=>({...d,points:d.points.map(([p,m,x])=>[p*f,m*f,x*f])}))}var J=(r,t,e,n,i)=>Nt(e,t,r,r,n).map(s=>({...s,finish:i}));function sl(){let r="#c3c6c8",t="#1f1b1a",e=(n,i,s,o,a)=>J(n,i,s,"#5a4038").map(c=>({...c,glow:[o,a]}));return[...J([-.35,.05,.35,.72],0,.1,t),...Nt(.24,.1,[-.32,.47,.32,.66],[-.33,.47,.33,.71],"#33271f"),...[.622,.636].flatMap(n=>J([-.17,n,.17,n+.004],.23,.244,r)),...J([-.055,.545,.055,.562],.23,.2435,"#b7923f"),...J([-.335,.452,.335,.472],.1,.25,r),...[-.18,-.06,.06,.18].flatMap(n=>J([n-.052,.2,n+.052,.445],.1,.115,"#6b5a50")),...e([-.235,.216,.235,.232],.14,.156,"#ff7a30",1),...e([-.235,.25,.235,.262],.14,.152,"#e8501c",.7),...[.31,.38].flatMap(n=>J([-.235,n,.235,n+.012],.14,.152,"#8d8078")),...[.205,.275].flatMap(n=>J([-.29,n,.29,n+.006],.222,.228,r)),...[-1,1].flatMap(n=>[...J([n*.298-.012,.19,n*.298+.012,.452],.21,.234,r),...J([n*.252-.006,.19,n*.252+.006,.452],.2,.212,r)]),...J([-.33,.045,.33,.19],.1,.235,"#241e1b"),...J([-.2,.09,.2,.096],.235,.238,"#4a423c"),...[-1,1].flatMap(n=>J([n*.29-.022,0,n*.29+.022,.045],.17,.225,t))]}var lr=(r,t,e,n,i,s=18)=>Array.from({length:s},(o,a)=>{let c=(l,u)=>[Math.cos(l/s*2*Math.PI)*u,r+Math.sin(l/s*2*Math.PI)*u,n];return{points:t?[c(a,t),c(a,e),c(a+1,e),c(a+1,t)]:[[0,r,n],c(a,e),c(a+1,e)],facing:[0,0,1],colour:i}});function rl(r){let e=[...J([-.13,0,.13,.44],-.26,0,"#201f21")];for(let[a,c]of[[.375,.027],[.275,.05],[.125,.088]])e.push(...lr(a,0,c*.82,.002,"#141416"),...lr(a,c*.82,c,.004,"#4b4b50"));if(r.count===0)return e;let n=["#d8d4c8","#2c2b2d","#8d8a84","#ece8dd","#3b3a3c","#a29c90","#c23a35","#5b5956","#dcd6c6","#77736c"],i=a=>(a*37%11-5)*.0011,s=.44,o=a=>{for(let c=0;c<a;c++,s+=.0104)e.push(...J([-.112+i(c+a),s,.03+i(c+a),s+.0098],-.2,-.076,c%3?"#4a494b":"#8f8d8a"))};o(4);for(let a=0;a<10;a++,s+=.0168)for(let c of[0,1])e.push(...J([-.112+c*.071+i(a+c*5),s,-.043+c*.071+i(a+c*5),s+.016],-.19,-.08,n[(a*3+c*7)%n.length]));return o(5),[...e,...J([-.1,s,-.03,s+.105],-.17,-.166,"#e6e1d2")]}var ol=()=>[...J([-.16,0,-.06,.016],-.03,.034,"#e7e2d6"),...J([-.146,.016,-.074,.0165],-.018,.022,"#c98f7c"),...J([-.035,0,.03,.014],0,.05,"#a8302f"),...Nt(0,-.012,[.04,0,.17,.125],[.04,0,.17,.125],"#eeeade")];function al(r){let[t,e]=r.size,n=t/2,i=(s,o,a=.012)=>J(s,o-a,o,"#fff","pine");return[...i([-n,0,n,e],.012),...i([-n+.045,.05,n-.03,e-.05],.03,.018),...i([-n+.045,.05,-n+.105,e-.05],.036,.006),...i([n-.09,.05,n-.03,e-.05],.036,.006),...i([-n+.105,e-.12,n-.09,e-.05],.036,.006),...i([-n+.105,.05,n-.09,.13],.036,.006),...[.14,e-.21].flatMap(s=>J([-n+.03,s,-n+.046,s+.07],.012,.04,"#241e1a")),...J([n-.07,e/2,n-.05,e/2+.02],.036,.055,"#5b3a1e")]}function hr(r,t,e){let[n,i]=r.size,s=n/2,{wide:o,deep:a}=t,c={colour:t.colour,finish:t.finish},l=(p,m)=>[[-s+p,p,m],[s-p,p,m],[s-p,i-p,m],[-s+p,i-p,m]],u=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]],f=(p,m,x,v)=>u.map((M,R)=>({points:[p[R],p[(R+1)%4],m[(R+1)%4],m[R]],facing:[M[0]*x,M[1]*x,v],...c}));return[...t.gilt?f(l(o,.012),l(o+.02,.006),-.5,1).map(p=>({...p,finish:void 0,colour:"#b99a5b"})):[],...f(l(0,0),l(0,a*.7),1,0),...f(l(0,a*.7),l(o*.35,a),.5,1),...f(l(o*.35,a),l(o,.006),-.4,1),{points:l(o,.005),facing:[0,0,1],...e}]}function fn(r,t,e,n,i,s,o){let a=s,c=()=>(a=a*16807%2147483647)/2147483647,l=[];for(let u=0;u<r;u++){let f=(u+c()*.8)/r*2*Math.PI*5,d=t*(.6+c()*.5),p=e*(.6+c()*.6),m=[Math.cos(f),Math.sin(f)],x=4,v=i[u%i.length],M=(R,b)=>{let y=R/x,h=n*(1-y*y)*b;return[m[0]*d*y-m[1]*h,Math.max(o-.12,o+p*4*y*(1-y)-d*.75*y*y*y),m[1]*d*y+m[0]*h]};for(let R=0;R<x;R++)for(let b of[1,-1])l.push({points:[M(R,-1),M(R,1),M(R+1,1),M(R+1,-1)],facing:[0,b,.001],colour:v})}return l}var Qe=(r,t,e,n=10)=>{let i=(s,o,a)=>[Math.cos(s/n*2*Math.PI)*o,a,Math.sin(s/n*2*Math.PI)*o];return[...Array.from({length:n},(s,o)=>({points:[i(o,r*.75,0),i(o+1,r*.75,0),i(o+1,r,t),i(o,r,t)],facing:[...i(o+.5,1,0)],colour:e})),{points:Array.from({length:n},(s,o)=>i(o,r,t-.004)),facing:[0,1,0],colour:"#3a2c22"}]};function cl(){let n=(o,a,c)=>[Math.cos(o/14*2*Math.PI)*a,c,Math.sin(o/14*2*Math.PI)*a],i=[];for(let o=0;o<14;o++){let a=n(o+.5,1,0);for(let c of[1,-1])i.push({points:[n(o,.17,-.45),n(o+1,.17,-.45),n(o+1,.1,-.27),n(o,.1,-.27)],facing:[a[0]*c,.2*c,a[2]*c],colour:"#efe6d2",lit:c>0?["#ffce8c",.82]:["#ffe3b4",1]})}let s=J([-.028,-.4,.028,-.32],-.028,.028,"#f4f0e6").map(o=>({...o,lit:["#fff0d0",1.2]}));return[...i,...s,...J([-.004,-.32,.004,0],-.004,.004,"#d9d4c8"),...J([-.04,-.025,.04,0],-.04,.04,"#e9e5da")]}function ll(r){let[t,e]=r.size,n=r.colour??"#efeeea",i=Math.round(t/.055),s=t/i;return[...J([-t/2,.12,t/2,.12+e],.03,.062,n),...Array.from({length:i},(o,a)=>Nt(.074,.062,[-t/2+(a+.28)*s,.155,-t/2+(a+.72)*s,.085+e],[-t/2+(a+.1)*s,.145,-t/2+(a+.9)*s,.095+e],n).slice(0,5)).flat(),...[-1,1].flatMap(o=>[...J([o*(t/2+.03)-.008,0,o*(t/2+.03)+.008,.17],.036,.052,n),...J([o*(t/2+.02)-.02,.15,o*(t/2+.02)+.02,.17],.034,.054,n)])]}var ur={"tv-1990s":il,"gas-fire":sl,speaker:rl,tapes:ol,"cabinet-front":al,radiator:ll,pendant:cl,settee:Ps,"spindle-chair":Is,curtain:Ls,"curtain-pole":Ds,chandelier:Us,"corner-shelf":Ns,lamp:Fs,"umbrella-plant":Os,"hanging-plant":Bs,"vase-of-lilies":zs,clock:ks,"hi-fi":Vs,"cd-tower":Hs,videos:Gs,bookshelf:Ws,candlestick:Xs,"picket-fence":Ys,"picket-gate":Zs,bush:$s,"tv-1980s":Ks,"trestle-table":Qs,"double-bed":js,"wardrobe-fronts":ir,"computer-desk":or,"keyboard-shelf":ar,"desk-chair":cr,"single-bed":tr,"bunk-bed":er,"curtain-rail":nr,"coat-hooks":sr,framed:r=>hr(r,{wide:.045,deep:.022,colour:r.colour},{finish:r.finish,colour:r.finish?void 0:"#e9e2d0"}),mirror:r=>hr(r,{wide:hl-.02,deep:.035,gilt:!0,finish:r.finish,colour:r.colour},{colour:"#a9adae"}),"spider-plant":()=>[...Qe(.075,.12,"#6d3f2c"),...fn(38,.33,.17,.0075,["#5f7a45","#7f9560","#a9b487","#4d6a3a"],7,.12)],"pot-plant":()=>[...Qe(.045,.06,"#3b2f2b"),...fn(26,.075,.075,.011,["#3f5433","#33472b","#546b41"],11,.06)],dish:()=>[...Qe(.085,.035,"#4c4a4a",14)]},hl=.095;var Ft=1e-4,mn=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],Bn=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],zn=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],Oe=r=>{let t=Math.hypot(...r)||1;return[r[0]/t,r[1]/t,r[2]/t]},Be=r=>{let t=0;for(let e=0;e<r.length;e++){let n=r[(e+1)%r.length];t+=r[e][0]*n[1]-n[0]*r[e][1]}return t/2},pn=r=>Be(r)>0?r:[...r].reverse(),dr=r=>Be(r)>0?[...r].reverse():r;function re(r,t){let e=[];return r.forEach((n,i)=>{let s=r[(i+1)%r.length],o=t(n),a=t(s);if(o>=0&&e.push(n),o>0&&a<0||o<0&&a>0){let c=o/(o-a);e.push([n[0]+(s[0]-n[0])*c,n[1]+(s[1]-n[1])*c])}}),e.filter((n,i)=>{let s=e[(i+1)%e.length];return Math.hypot(n[0]-s[0],n[1]-s[1])>Ft})}function ul(r){if(r.length!==4)return[r];let t=Oe(zn(mn(r[1],r[0]),mn(r[2],r[0])));return Math.abs(Bn(mn(r[3],r[0]),t))<2e-4?[r]:[[r[0],r[1],r[2]],[r[0],r[2],r[3]]]}var Si=2.3,wi=.72;function dl(r){let t=[],e=[],n=[],i=[],s=h=>r.levels.find(g=>g.id===h);function o(h,g,_,w=!1){let S=[0,0,0];if(h.forEach((D,I)=>{let O=h[(I+1)%h.length];S=[S[0]+(D[1]-O[1])*(D[2]+O[2]),S[1]+(D[2]-O[2])*(D[0]+O[0]),S[2]+(D[0]-O[0])*(D[1]+O[1])]}),Math.hypot(...S)<1e-7)return;S=Oe(S),Bn(S,g)<0&&(S=[-S[0],-S[1],-S[2]],h=[...h].reverse());let L=Math.abs(S[1])>.999?[1,0,0]:Oe([S[2],0,-S[0]]);w&&Math.abs(S[1])>.999&&(L=Oe([1-S[0]*S[0],-S[0]*S[1],-S[0]*S[2]]));let E=zn(S,L);a(h[0],L,E,S,[h.map(D=>{let I=mn(D,h[0]);return[Bn(I,L),Bn(I,E)]})],_)}function a(h,g,_,w,S,L){if(S=S.filter(I=>Math.abs(Be(I))>1e-6),!S.length)return;let E=S.flat(),D=[Math.min(...E.map(I=>I[0])),Math.min(...E.map(I=>I[1])),Math.max(...E.map(I=>I[0])),Math.max(...E.map(I=>I[1]))];t.push({...L,o:h,u:g,v:_,n:w,polys:S,box:D,chart:[0,0,0,0]})}let c=(h,g)=>h.map(([_,w])=>[_,g,w]);function l(h,g,_,w,S={}){S.top||o(c(h,_),[0,1,0],w),S.bottom||o(c(h,g),[0,-1,0],w);let L=Be(h)>0?1:-1;h.forEach((E,D)=>{if(S.sides?.includes(D))return;let I=h[(D+1)%h.length];o([[E[0],g,E[1]],[I[0],g,I[1]],[I[0],_,I[1]],[E[0],_,E[1]]],[(I[1]-E[1])*L,0,-(I[0]-E[0])*L],w)})}function u(h,g,_,w,S,L=!1){let E=Oe(mn(g,h)),D=Math.abs(E[1])>.99?[1,0,0]:Oe(zn(E,[0,1,0])),I=zn(D,E),O=(P,A,U)=>[P[0]+D[0]*A*_/2+I[0]*U*w/2,P[1]+D[1]*A*_/2+I[1]*U*w/2,P[2]+D[2]*A*_/2+I[2]*U*w/2],T=[[-1,-1],[1,-1],[1,1],[-1,1]];T.forEach(([P,A],U)=>{let[N,z]=T[(U+1)%4],C=(P+N)/2,G=(A+z)/2;o([O(h,P,A),O(g,P,A),O(g,N,z),O(h,N,z)],[D[0]*C+I[0]*G,D[1]*C+I[1]*G,D[2]*C+I[2]*G],S)}),L&&(o(T.map(([P,A])=>O(h,P,A)),[-E[0],-E[1],-E[2]],S),o(T.map(([P,A])=>O(g,P,A)),E,S))}function f(h,g,_,w){let S=Math.hypot(g[0]-h[0],g[1]-h[1]),L=[(g[0]-h[0])/S,(g[1]-h[1])/S],E=[];for(let D of r.openings)if(D.y[0]<w&&D.y[1]>_)for(let I of[D.near,D.far]){let O=I.map(A=>{let U=[A[0]-h[0],A[1]-h[1]];return[U[0]*L[0]+U[1]*L[1],Math.abs(U[0]*L[1]-U[1]*L[0])]});if(O[0][1]>.004||O[1][1]>.004)continue;let T=Math.max(0,Math.min(O[0][0],O[1][0])),P=Math.min(S,Math.max(O[0][0],O[1][0]));P-T>.005&&!E.some(A=>A.o===D)&&E.push({o:D,s0:T,s1:P})}return{l:S,d:L,found:E.sort((D,I)=>D.s0-I.s0)}}function d(h,g,_,w,S,L){let E=[(h[0]+g[0])/2,(h[1]+g[1])/2],{l:D,d:I,found:O}=f(h,g,_,typeof w=="number"?w:w(E)),T=U=>typeof w=="number"?w:w([h[0]+I[0]*U,h[1]+I[1]*U]),P=[0,D,...S.filter(U=>U>Ft&&U<D-Ft),...O.flatMap(U=>[U.s0,U.s1])].sort((U,N)=>U-N).filter((U,N,z)=>!N||U-z[N-1]>Ft),A=[];for(let U=0;U+1<P.length;U++){let N=P[U],z=P[U+1],C=(N+z)/2,G=[[_,1/0]];for(let{o:B}of O.filter(X=>X.s0<C&&X.s1>C))G=G.flatMap(([X,W])=>[[X,Math.min(W,B.y[0])],[Math.max(X,B.y[1]),W]]).filter(([X,W])=>W-X>.001);for(let[B,X]of G){let W=Math.min(X,T(N+Ft/2)),Q=Math.min(X,T(z-Ft/2));W<=B+.001&&Q<=B+.001||A.push([[N,B],[z,B],[z,Math.max(B,Q)],[N,Math.max(B,W)]])}}return a([h[0],0,h[1]],[I[0],0,I[1]],[0,1,0],[-I[1],0,I[0]],A,L),O}function p(h){let g=[];for(let _ of h){let w=g[g.length-1];w&&w.y0===_.y0&&w.plain===_.plain&&Math.hypot(w.to[0]-_.from[0],w.to[1]-_.from[1])<Ft&&Math.abs((w.to[0]-w.from[0])*(_.to[1]-_.from[1])-(w.to[1]-w.from[1])*(_.to[0]-_.from[0]))<Ft?g[g.length-1]={...w,to:_.to,y1:Math.max(w.y1,_.y1)}:g.push({..._})}return g}let m=h=>g=>h.side==="left"?g[0]-h.line:h.side==="back"?g[1]-h.line:h.line-g[1];for(let h of r.rooms){let g=s(h.level),_=h.ceiling??g.ceiling,w=h.sure??"plan",S={layer:g.id,room:h.id,sure:w,inside:!0},L={...S,layer:`${g.id}Top`,sure:"photo",part:"ceiling",tone:"ceiling"},E=pn(h.outline);o(c(pn(h.floorOutline??E),g.floor),[0,1,0],{...S,part:"floor",tone:"floor",finish:h.carpet,sure:h.carpet?"photo":S.sure});let D=h.slopes??[],I=(_-g.floor-Si)/wi,O=A=>Math.min(_,...D.map(U=>g.floor+Si+m(U)(A)*wi)),T=pn(h.ceilingOutline??E);D.forEach((A,U)=>{let N=m(A),z=re(pn(h.ceilingOutline??E),C=>I-N(C));D.forEach((C,G)=>{G!==U&&(z=re(z,B=>m(C)(B)-N(B)))}),z.length>2&&o(z.map(C=>[C[0],g.floor+Si+N(C)*wi,C[1]]),[0,-1,0],L),T=re(T,C=>N(C)-I)}),T.length>2&&o(c(T,_),[0,-1,0],L);let P=h.walls??E.map((A,U)=>({from:A,to:E[(U+1)%E.length],y0:g.floor,y1:_}));for(let A of P){let U=Math.hypot(A.to[0]-A.from[0],A.to[1]-A.from[1]),N=D.flatMap(Q=>{let tt=m(Q),H=tt(A.from),k=tt(A.to);return Math.abs(k-H)<Ft?[]:[(I-H)/(k-H)*U]}),z=D.length?Q=>Math.min(A.y1,O(Q)):A.y1,C=(Q,tt)=>Math.hypot(Q[0]-tt[0],Q[1]-tt[1])<.01,G=h.coats?.find(Q=>C(Q.from,A.from)&&C(Q.to,A.to)||C(Q.from,A.to)&&C(Q.to,A.from)),B=G??h.paint,X={...S,part:"wall",tone:"wall",finish:B?.finish,colour:B?.colour,in:B?.in,sure:B?.sure==="guess"?"guess":w},W=h.pictureRail&&h.paint?.above&&!G?g.floor+h.pictureRail:0;W&&W>A.y0&&W<A.y1?(d(A.from,A.to,A.y0,typeof z=="number"?W:Q=>Math.min(W,z(Q)),N,X),d(A.from,A.to,W,z,N,{...X,finish:void 0,colour:void 0,...h.paint.above})):d(A.from,A.to,A.y0,z,N,X)}for(let A of p(P)){let U=Math.hypot(A.to[0]-A.from[0],A.to[1]-A.from[1]),N=[(A.to[0]-A.from[0])/U,(A.to[1]-A.from[1])/U],{found:z}=f(A.from,A.to,A.y0,A.y1),C=[-N[1],N[0]],G=(B,X,W,Q)=>{if(A.y0>B+.02||A.y1<X)return;let tt=[[-W,U+W]],H=(k,$)=>{tt=tt.flatMap(([F,Y])=>[[F,Math.min(Y,k)],[Math.max(F,$),Y]]).filter(([F,Y])=>Y-F>.03)};for(let k of z)k.o.y[0]<X&&k.o.y[1]+.07>B&&H(k.s0-.07,k.s1+.07);if(h.void){let k=h.void,$=F=>{let Y=A.from[0]+N[0]*F,j=A.from[1]+N[1]*F;return Y>k.x[0]-Ft&&Y<k.x[1]+Ft&&j>k.z[0]-Ft&&j<k.z[1]+Ft};if(!Q)for(let F=0;F<40;F++)$(U*F/40)&&$(U*(F+1)/40)&&H(U*F/40-.03,U*(F+1)/40)}for(let[k,$]of tt){let F=(_t,Ct)=>[A.from[0]+N[0]*_t+C[0]*Ct,A.from[1]+N[1]*_t+C[1]*Ct],[Y,j,it,et]=[F(k,0),F($,0),F($,W),F(k,W)],lt={...S,part:Q?"picture rail":"skirting",tone:"trim",colour:Q?h.paint?.rail:h.paint?.trim};o([[et[0],B,et[1]],[it[0],B,it[1]],[it[0],X,it[1]],[et[0],X,et[1]]],[C[0],0,C[1]],lt),o(c([Y,j,it,et],X),[0,1,0],lt),Q&&o(c([Y,j,it,et],B),[0,-1,0],lt)}};if(h.skirting&&G(g.floor,g.floor+.14,.018,!1),h.pictureRail&&!A.plain&&G(g.floor+h.pictureRail,g.floor+h.pictureRail+.045,.022,!0),h.coving&&A.y1>_-.01){let B=($,F)=>{let Y=p(P).find(et=>et!==A&&Math.hypot((F?et.to:et.from)[0]-$[0],(F?et.to:et.from)[1]-$[1])<.01);if(!Y)return 0;let j=F?[$[0]-Y.from[0],$[1]-Y.from[1]]:[Y.to[0]-$[0],Y.to[1]-$[1]],it=Math.hypot(...j)||1;return Math.sign(j[0]/it*C[0]+j[1]/it*C[1])*(F?-1:1)},X=h.coving,W=X*.9,Q=B(A.from,!0)*W,tt=B(A.to,!1)*W,H=($,F)=>[A.from[0]+N[0]*$+C[0]*F,A.from[1]+N[1]*$+C[1]*F],k=[[0,_-X],[W*.18,_-X*.96],[W*.42,_-X*.45],[W,_-X*.1],[W,_]];for(let $=0;$+1<k.length;$++){let[[F,Y],[j,it]]=[k[$],k[$+1]],et=(_t,Ct,V)=>{let at=H(_t,Ct);return[at[0],V,at[1]]},lt=_t=>_t/W;o([et(Q*lt(F),F,Y),et(U-tt*lt(F),F,Y),et(U-tt*lt(j),j,it),et(Q*lt(j),j,it)],[C[0],-.8,C[1]],{...S,part:"coving",tone:"ceiling"})}}for(let{o:B,s0:X,s1:W}of z){if(B.id==="bay"||h.id==="bay")continue;let Q=.07,tt=.02,H={...S,sure:B.sure,part:"frame",tone:"trim",colour:h.paint?.trim},k=(F,Y)=>[A.from[0]+N[0]*F+C[0]*Y,A.from[1]+N[1]*F+C[1]*Y],$=(F,Y,j,it,et=tt)=>{F=Math.max(F,.002),Y=Math.min(Y,U-.002),Y-F>.004&&l([k(F,.001),k(Y,.001),k(Y,et),k(F,et)],j,it,H,{sides:[0],bottom:B.kind!=="window"&&j<=g.floor+.01})};$(X-Q,X,B.y[0],B.y[1]),$(W,W+Q,B.y[0],B.y[1]),$(X-Q,W+Q,B.y[1],B.y[1]+Q),B.kind==="window"&&$(X-Q-.03,W+Q+.03,B.y[0]-.035,B.y[0],.05)}}}for(let h of r.openings){let g=s(h.level),[_,w]=h.near,[S,L]=h.far,E=[(_[0]+w[0]+S[0]+L[0])/4,(_[1]+w[1]+S[1]+L[1])/4],[D,I]=h.y,O={layer:g.id,part:"reveal",tone:"trim",sure:h.sure,inside:!0,room:h.id};if(Math.hypot(_[0]-S[0],_[1]-S[1])>.01){for(let[U,N]of[[_,S],[w,L]])o([[U[0],D,U[1]],[N[0],D,N[1]],[N[0],I,N[1]],[U[0],I,U[1]]],[E[0]-U[0],0,E[1]-U[1]],{...O,...h.lining});o(c([_,w,L,S],I),[0,-1,0],{...O,...h.lining}),o(c([_,w,L,S],D),[0,1,0],{...O,tone:h.kind==="window"||D>g.floor+.3?"trim":"floor",finish:h.carpet,colour:h.carpet?void 0:h.lining?.colour})}let T=Math.hypot(w[0]-_[0],w[1]-_[1]),P=[(w[0]-_[0])/T,(w[1]-_[1])/T],A=Oe([S[0]+L[0]-_[0]-w[0],0,S[1]+L[1]-_[1]-w[1]]);if(h.kind==="window"){let N=Math.hypot(E[0]-(_[0]+w[0])/2,E[1]-(_[1]+w[1])/2)*2,z=(Y,j,it=0)=>[_[0]+P[0]*Y+A[0]*(N*.7+it),j,_[1]+P[1]*Y+A[2]*(N*.7+it)],C={...O,part:"window",finish:void 0,colour:"#f3f4f3"},G=(Y,j,it,et=.05,lt=0)=>v(z(Y,j,lt),z(Y,it,lt),P,A,et,.06,C),B=(Y,j,it,et=.05,lt=0)=>v(z(j,Y,lt),z(it,Y,lt),[0,0],A,et,.06,C);G(.05/2,D,I),G(T-.05/2,D,I),B(D+.05/2,0,T),B(I-.05/2,0,T);let X=[0,...h.uprights??[],1].map(Y=>Y*T),W=[0,...h.crossbars??[],1].map(Y=>D+(I-D)*Y);X.slice(1,-1).forEach(Y=>G(Y,D,I)),W.slice(1,-1).forEach(Y=>B(Y,0,T));let Q=0;for(let Y=0;Y+1<W.length;Y++)for(let j=0;j+1<X.length;j++,Q++){let it=(V,at)=>V===0||V===at?.05:.025,et=X[j]+it(j,X.length-1),lt=X[j+1]-it(j+1,X.length-1),_t=W[Y]+it(Y,W.length-1),Ct=W[Y+1]-it(Y+1,W.length-1);h.openers?.includes(Q)&&(G(et+.042/2-.006,_t-.006,Ct+.006,.042,.014),G(lt-.042/2+.006,_t-.006,Ct+.006,.042,.014),B(_t+.042/2-.006,et,lt,.042,.014),B(Ct-.042/2+.006,et,lt,.042,.014),et+=.042,lt-=.042,_t+=.042,Ct-=.042),n.push({points:[z(et,_t),z(lt,_t),z(lt,Ct),z(et,Ct)],out:[A[0],0,A[2]],frosted:!!h.frosted,layer:g.id})}let[tt,H]=Math.hypot(S[0]-_[0],S[1]-_[1])<Math.hypot(L[0]-_[0],L[1]-_[1])?[S,L]:[L,S],k=(Y,j)=>{let it=Math.hypot(H[0]-tt[0],H[1]-tt[1]);return[tt[0]+(H[0]-tt[0])/it*Y+A[0]*j,tt[1]+(H[1]-tt[1])/it*Y+A[2]*j]},$=Math.hypot(H[0]-tt[0],H[1]-tt[1]),F=(Y,j,it,et,lt)=>l([k(-Y,.001),k($+Y,.001),k($+Y,j),k(-Y,j)],it,et,{...O,inside:!1,part:"ledge",...lt},{});h.ledge&&F(.06,.055,D-.045,D+.004,{colour:"#eceded"}),h.hood&&F(.13,.07,I+.03,I+.12,{tone:"outer",finish:h.hood})}if(h.kind==="door"){let U=h.hinge?w:_,N=h.hinge?[-P[0],-P[1]]:P,z=[A[0],A[2]],C=(h.open??90)*Math.PI/180,G=T-(h.outside?.001:.006),B=[U[0]+N[0]*5e-4+z[0]*.004,U[1]+N[1]*5e-4+z[1]*.004],X=(W,Q)=>{let tt=t.length,H=[N[0]*Math.cos(W)-z[0]*Math.sin(W),N[1]*Math.cos(W)-z[1]*Math.sin(W)],k=[N[0]*Math.sin(W)+z[0]*Math.cos(W),N[1]*Math.sin(W)+z[1]*Math.cos(W)],$=(j,it)=>[B[0]+H[0]*j+k[0]*it,B[1]+H[1]*j+k[1]*it],F=D+(h.outside?0:.004),Y=I-(h.outside?0:.003);if(x(h.leaf??{handle:{kind:"lever",y:.5,colour:"#b9a25e"}},G,Y-F,(j,it,et)=>{let lt=$(j,it);return[lt[0],F+et,lt[1]]},[H[0],0,H[1]],[k[0],0,k[1]],{...O,layer:Q,part:"door",tone:"trim",finish:void 0}),h.outside&&Q==="shut")for(let j of t.slice(tt))j.n[0]*z[0]+j.n[2]*z[1]>.3&&(j.inside=!1);return[tt,t.length]};e.push({id:h.id,name:h.name??"door",level:h.level,shut:X(0,"shut"),open:X(C,"open"),hinge:B,along:N,out:z,width:G,y:[D,I],swing:C,startsShut:!!h.shut,outside:!!h.outside})}}function x(h,g,_,w,S,L,E){let I={...E,finish:h.finish,colour:h.colour},O=(N,z,C,G,B,X)=>o([N,z,C,G],B,{...I,...X}),T=(N,z=0)=>{let C=g*N.x[0],G=g*N.x[1],B=_*N.y[0],X=_*N.y[1],W=N.arch??0,Q=W?8:1,tt=(C+G)/2,H=(G-C)/2,k=(B+X+W)/2,$=(X+W-B)/2,F=(H-z)/H,Y=($-z)/$;return[[C,B],[G,B],...Array.from({length:Q+1},(it,et)=>[G-(G-C)*et/Q,X+W*(1-(2*et/Q-1)**2)])].map(([it,et])=>[tt+(it-tt)*F,k+(et-k)*Y])},P=[...h.lights??[],...h.proud?[]:h.panels??[]],A=[-S[0],0,-S[2]];O(w(0,0,0),w(0,.04,0),w(0,.04,_),w(0,0,_),A,{}),O(w(g,0,0),w(g,.04,0),w(g,.04,_),w(g,0,_),S,{}),O(w(0,0,_),w(g,0,_),w(g,.04,_),w(0,.04,_),[0,1,0],{}),O(w(0,0,0),w(g,0,0),w(g,.04,0),w(0,.04,0),[0,-1,0],{});for(let N of[1,-1]){let j=function(V,at){o(V.map(gt=>G(gt,at)),C,{...I,grain:{shift:.19+V[0][0]}})};var U=j;let z=N>0?.04:0,C=[L[0]*N,0,L[2]*N],G=([V,at],gt=0)=>w(V,z-N*gt,at),B=[...new Set([0,g,...P.flatMap(V=>[g*V.x[0],g*V.x[1]])])].sort((V,at)=>V-at),X=[...new Set([0,_,...P.flatMap(V=>[_*V.y[0],_*V.y[1],_*V.y[1]+(V.arch??0)])])].sort((V,at)=>V-at),W=P.length?Math.min(...P.map(V=>V.x[0]))*g:g,Q=P.length?Math.max(...P.map(V=>V.x[1]))*g:g,tt=[],H=[];for(let V=0;V+1<X.length;V++)for(let at=0;at+1<B.length;at++){let gt=(B[at]+B[at+1])/2,Rt=(X[V]+X[V+1])/2,Qt=P.filter(wt=>Rt>_*wt.y[0]&&Rt<_*wt.y[1]+(wt.arch??0)),Ot=Qt.find(wt=>gt>g*wt.x[0]&&gt<g*wt.x[1]);if(Ot&&Rt<_*Ot.y[1])continue;let qt=[[B[at],X[V]],[B[at+1],X[V]],[B[at+1],X[V+1]],[B[at],X[V+1]]];if(Ot){let wt=T(Ot).slice(2),le=Math.floor(wt.length/2);tt.push([...wt.slice(0,le+1).reverse(),[B[at+1],X[V+1]]],[...wt.slice(le).reverse(),[B[at],X[V+1]]])}else(gt<W||gt>Q||Qt.length?tt:H).push(qt)}let k=[C[2],0,-C[0]],$=(V,at)=>{if(!V.length)return;let gt=G([0,0]),Rt=k[0]*S[0]+k[2]*S[2];a(gt,k,[0,1,0],C,V.map(Qt=>{let Ot=Qt.map(([qt,wt])=>[qt*Rt,wt]);return Be(Ot)>0?Ot:Ot.reverse()}),{...I,...at})};$(tt,{grain:{}}),$(H,{grain:{across:!0,shift:.37}});let F=(V,at,gt,Rt,Qt={})=>V.forEach((Ot,qt)=>{let wt=(qt+1)%V.length,le=[(Ot[0]+V[wt][0])/2,(Ot[1]+V[wt][1])/2],ze=[(gt[qt][0]+gt[wt][0])/2,(gt[qt][1]+gt[wt][1])/2],we=ze[0]-le[0],ke=ze[1]-le[1],Ee=Math.hypot(we,ke)||1,Te=(Rt-at)/Ee,mr=[C[0]*Ee+S[0]*we*Te,ke*Te,C[2]*Ee+S[2]*we*Te];O(G(Ot,at),G(V[wt],at),G(gt[wt],Rt),G(gt[qt],Rt),mr,Qt)}),Y=(V,at)=>{let gt=T(V,.012);a(G([0,0],.04/2-8e-4),k,[0,1,0],C,[gt.map(([Rt,Qt])=>[Rt*(k[0]*S[0]+k[2]*S[2]),Qt])].map(Rt=>Be(Rt)>0?Rt:[...Rt].reverse()),{...E,part:"glass",finish:at,colour:void 0})};for(let V of h.lights??[])h.proud?(F(T(V,-.034),0,T(V,-.024),-.011),F(T(V,-.024),-.011,T(V,-.008),-.011),F(T(V,-.008),-.011,T(V,.004),.004),F(T(V,.004),.004,T(V,.012),.04/2)):(F(T(V),0,T(V,.012),.009),F(T(V,.012),.009,T(V,.012),.04/2)),Y(V,V.glass);for(let V of h.panels??[]){for(let at=0;at<(V.mouldings??0);at++){let gt=at*.055;F(T(V,gt),0,T(V,gt+.01),-.007),F(T(V,gt+.01),-.007,T(V,gt+.024),0)}h.proud||(F(T(V),0,T(V,.013),.011),V.raised?(F(T(V,.013),.011,T(V,.022),.012),F(T(V,.022),.012,T(V,.05),.004),j(T(V,.05),.004)):j(T(V,.013),.011))}let it=h.handle,et={...E,part:"handle",colour:it.colour},lt=g-.052,_t=_*it.y,Ct=(V,at,gt,Rt,Qt,Ot)=>{let[qt,wt,le,ze]=[[V,gt],[at,gt],[at,Rt],[V,Rt]].map(Te=>G(Te,-Ot)),[we,ke,Ee,gn]=[[V,gt],[at,gt],[at,Rt],[V,Rt]].map(Te=>G(Te,-Qt));o([qt,wt,le,ze],C,et),o([qt,wt,ke,we],[0,-1,0],et),o([ze,le,Ee,gn],[0,1,0],et),o([qt,ze,gn,we],A,et),o([wt,le,Ee,ke],S,et),Qt>.002&&o([we,ke,Ee,gn],[-C[0],0,-C[2]],et)};it.kind==="lever"?(it.plate!==!1&&Ct(lt-.02,lt+.02,_t-.075,_t+.075,0,.005),Ct(lt-.011,lt+.011,_t+.014,_t+.036,.004,.042),Ct(lt-.075,lt+.011,_t+.018,_t+.032,.034,.048),Ct(lt-.108,lt-.075,_t+.013,_t+.026,.036,.048)):(Ct(lt-.006,lt+.006,_t-.006,_t+.006,0,.018),Ct(lt-.014,lt+.014,_t-.014,_t+.014,.018,.034)),h.letterbox&&Ct(g/2-.13,g/2+.13,_*h.letterbox-.028,_*h.letterbox+.028,0,.007)}}function v(h,g,_,w,S,L,E){let D=_[0]||_[1]?[_[0],0,_[1]]:[0,1,0],I=(T,P,A)=>[T[0]+D[0]*P*S/2+w[0]*A*L/2,T[1]+D[1]*P*S/2+w[1]*A*L/2,T[2]+D[2]*P*S/2+w[2]*A*L/2],O=[[-1,-1],[1,-1],[1,1],[-1,1]];O.forEach(([T,P],A)=>{let[U,N]=O[(A+1)%4],z=(T+U)/2,C=(P+N)/2;o([I(h,T,P),I(g,T,P),I(g,U,N),I(h,U,N)],[D[0]*z+w[0]*C,D[1]*z+w[1]*C,D[2]*z+w[2]*C],{...E,inside:O[A][1]+O[(A+1)%4][1]<=0})})}let M=[];{let h=r.stairs,g=s("first").floor,_=g/h.risers,w={layer:"ground",room:"hall",part:"stairs",tone:"stair",sure:h.sure,inside:!0,finish:h.carpet},[S,L]=h.x,E=h.start-h.straight*h.going,D=[[L,0,h.start]];for(let H=1;H<=h.straight;H++){let k=h.start-(H-1)*h.going,$=k-h.going,F=H*_;M.push({outline:[[S,$],[L,$],[L,k],[S,k]],y:F}),o([[S,F-_,k],[L,F-_,k],[L,F,k],[S,F,k]],[0,0,1],w),o([[S,F,k],[L,F,k],[L,F,$],[S,F,$]],[0,1,0],w),D.push([L,F,k],[L,F,$])}D.push([L,0,E]),o(D,[1,0,0],{...w,tone:"wall",finish:void 0,...h.paint});let I=[L,E],O=L-S,T=E-h.back,P=H=>{let k=H/h.winders*(Math.PI/2),$=Math.tan(k)*O;return $<=T+Ft?[S,E-$]:[L-T/Math.tan(k),h.back]},A=.2;for(let H=0;H<h.winders;H++){let k=P(H),$=P(H+1),F=[I,k];k[0]===S&&$[0]!==S&&F.push([S,h.back]),F.push($);let Y=(h.straight+1+H)*_;M.push({outline:F,y:Y}),l(F,Y-_-A+.02,Y,w)}let U=(h.straight+h.winders+1)*_-.31,N=L+h.top*h.going,z=[[N,s("ground").ceiling,E],[L,U,E]];for(let H=0;H<h.top;H++){let k=L+H*h.going,$=k+h.going,F=(h.straight+h.winders+1+H)*_;M.push({outline:[[k,h.back],[$,h.back],[$,E],[k,E]],y:F}),o([[k,F-_,h.back],[k,F-_,E],[k,F,E],[k,F,h.back]],[-1,0,0],w),o([[k,F,h.back],[$,F,h.back],[$,F,E],[k,F,E]],[0,1,0],w),z.push([k,F,E],[$,F,E])}o(z,[0,0,1],{...w,tone:"wall",finish:void 0,...h.paint}),o([[L,U,h.soffitFrom],[N,s("ground").ceiling,h.soffitFrom],[N,s("ground").ceiling,E],[L,U,E]],[1,-1,0],{...w,tone:"ceiling"});let C={...w,part:"banister",tone:"trim",finish:void 0},G=r.rooms.find(H=>H.id==="landing").void.z[1],B=(H,k,$,F)=>l([[H-.045,k-.045],[H+.045,k-.045],[H+.045,k+.045],[H-.045,k+.045]],$,F,C),X={...C,layer:"first"},W=L+.02;B(W,h.start,0,1.2),B(W,E,1.58,g+.93-_*2),u([W,1.06,h.start],[W,h.straight*_+.92,E],.055,.06,C),u([W,.1,h.start],[W,h.straight*_+.02,E],.035,.26,C);let Q=(h.straight*_-.09)/(h.start-E);for(let H=1;H<h.straight*2;H++){let k=h.start-H*h.going/2,$=(h.start-k)*Q;u([W,$+.2,k],[W,$+1,k],.032,.032,C)}l([[N-.045,E-.045],[N+.045,E-.045],[N+.045,E+.045],[N-.045,E+.045]],g-.25,g+.93,X),u([N,g+.7,E],[N,g+.7,G],.06,.06,X),u([N,g+.62,E],[W,g+.58-_*2,E],.05,.06,X),u([N,g+.03,E],[N,g+.03,G],.05,.06,X);let tt=Math.round((G-E)/.115);for(let H=1;H<tt;H++){let k=E+(G-E)*H/tt;u([N,g+.05,k],[N,g+.68,k],.032,.032,X)}for(let H=1;H<4;H++){let k=N+(W-N)*H/4,$=g-(_*2-.02)*(H/4);u([k,$-.12,E],[k,$+.58,E],.032,.032,X)}}function R(h,g,_,w,S,L){let E=Math.hypot(g[0]-h[0],g[1]-h[1]),D=[(g[0]-h[0])/E,(g[1]-h[1])/E],I=[-D[1],D[0]],O=S.map(C=>({...C,s:_?[E-C.s[1],E-C.s[0]]:C.s})).sort((C,G)=>C.s[0]-G.s[0]),T=(C,G,B=0)=>[h[0]+D[0]*C-I[0]*B,G,h[1]+D[1]*C-I[1]*B],{y0:P,y1:A}=w,U=[],N=(C,G,B,X,W,Q)=>U.push([[C,B],[G,X],[G,Q],[C,W]]),z=0;for(let C of O){N(z,C.s[0],P,P,A,A),z=C.s[1];let G={...L,finish:C.finish??L.finish,tone:C.tone??L.tone},B=C.rise?8:1,X=C.s[1]-C.s[0],W=Array.from({length:B+1},(Q,tt)=>{let H=tt/B;return[C.s[0]+X*H,C.y[1]+(C.rise??0)*(1-(2*H-1)**2)]});C.y[0]>P+.001&&N(C.s[0],C.s[1],P,P,C.y[0],C.y[0]);for(let Q=0;Q<B;Q++){let[tt,H]=[W[Q],W[Q+1]];N(tt[0],H[0],tt[1],H[1],A,A),o([T(tt[0],tt[1]),T(H[0],H[1]),T(H[0],H[1],C.deep),T(tt[0],tt[1],C.deep)],[0,-1,0],G)}o([T(C.s[0],C.y[0]),T(C.s[1],C.y[0]),T(C.s[1],C.y[0],C.deep),T(C.s[0],C.y[0],C.deep)],[0,1,0],G),o([T(C.s[0],C.y[0]),T(C.s[0],C.y[1]),T(C.s[0],C.y[1],C.deep),T(C.s[0],C.y[0],C.deep)],[D[0],0,D[1]],G),o([T(C.s[1],C.y[0]),T(C.s[1],C.y[1]),T(C.s[1],C.y[1],C.deep),T(C.s[1],C.y[0],C.deep)],[-D[0],0,-D[1]],G),o([T(C.s[0],C.y[0],C.deep),T(C.s[1],C.y[0],C.deep),...W.reverse().map(([Q,tt])=>T(Q,tt,C.deep))],[I[0],0,I[1]],G)}N(z,E,P,P,A,A),a([h[0],0,h[1]],[D[0],0,D[1]],[0,1,0],[I[0],0,I[1]],U,L)}for(let h of r.blocks){let g=h.kind!=="outside",_=h.tone??(h.kind==="built-in"?"trim":"fitting"),w={layer:h.layer,part:h.kind,room:h.id,tone:_,sure:h.sure,inside:g,finish:h.finish,colour:h.colour,lit:h.lit,era:h.era};if(h.roof){let I=dr(h.outline),O=I.reduce((P,A)=>[P[0]+A[0]/I.length,P[1]+A[1]/I.length],[0,0]),T=h.y1+h.roof.rise;I.forEach((P,A)=>{let U=I[(A+1)%I.length],N=z=>[O[0]+(z[0]-O[0])*.14,T,O[1]+(z[1]-O[1])*.14];o([[P[0],h.y1,P[1]],[U[0],h.y1,U[1]],N(U),N(P)],[P[0]+U[0]-2*O[0],1,P[1]+U[1]-2*O[1]],{...w,finish:h.roof.finish})})}let S=dr(h.outline),L=h.hollows??[],E=(I,O)=>Math.hypot(I[0]-O[0],I[1]-O[1])<Ft,D=S.map((I,O)=>{let T=S[(O+1)%S.length];return L.find(P=>E(P.from,I)&&E(P.to,T)||E(P.from,T)&&E(P.to,I))});l(S,h.y0,h.y1,w,{bottom:g&&h.kind!=="structure"&&h.y0<=s(h.layer==="first"?"first":"ground").floor+.01,sides:D.flatMap((I,O)=>I?[O]:[])}),D.forEach((I,O)=>{I&&R(S[O],S[(O+1)%S.length],!E(I.from,S[O]),h,I.in,w)})}for(let h of r.things){if(!h.moves){b(h,h.layer);continue}let g=[t.length,0];b(h,"rest"),g[1]=t.length;let _=[t.length,0];if(b({...h,...h.moves.to},"moved"),_[1]=t.length,g[1]-g[0]!==_[1]-_[0])throw new Error(`${h.id} isn't made of the same pieces once it's moved`);i.push({id:h.id,name:h.moves.name,use:h.moves.use,night:!!h.moves.night,hinge:h.moves.to.yaw===void 0?void 0:h.at,swing:h.moves.to.yaw===void 0?0:(h.moves.to.yaw-h.yaw)*Math.PI/180,seconds:h.moves.seconds??1,era:h.era,layer:h.layer,rest:g,moved:_})}function b(h,g){let _=h.yaw*Math.PI/180,w=Math.cos(_),S=Math.sin(_),L=([E,D,I])=>[E*w+I*S,D,-E*S+I*w];for(let E of ur[h.kind](h))for(let D of E.split?[[E.points[0],E.points[1],E.points[2]],[E.points[0],E.points[2],E.points[3]]]:ul(E.points))o(D.map(I=>{let[O,T,P]=L(I);return[h.at[0]+O,h.y+T,h.at[1]+P]}),L(E.facing),{layer:g,era:h.era,part:"thing",room:h.id,tone:"dark",sure:h.sure,inside:h.layer!=="out",finish:E.finish,colour:E.colour,glow:E.glow,lit:E.lit,grain:E.grain,crop:E.crop},E.split)}for(let h of r.shell)h.run.slice(1).forEach((g,_)=>d(h.run[_],g,h.y0,h.y1,[],{layer:h.level,part:"outside wall",tone:h.tone??"outer",finish:h.finish,sure:"plan",inside:!1}));for(let h of r.pipes)u(h.from,h.to,h.size[0],h.size[1],{layer:h.layer,part:"pipe",tone:"dark",colour:h.colour,sure:"photo",inside:!1},!0);let y=r.roof;for(let h of y.gables)o(h,[0,0,1],{layer:"roof",part:"gable",tone:"outer",finish:y.gableFinish,sure:"photo",inside:!1});for(let h of y.planes){let g={layer:"roof",part:"roof",tone:"roof",sure:"photo",inside:!1};o(h.points,[0,1,0],{...g,finish:y.finish}),o(h.points.map(_=>[_[0],_[1]-y.thickness,_[2]]),[0,-1,0],{...g,tone:"outer"});for(let _ of h.edge){let w=h.points[_],S=h.points[(_+1)%h.points.length],L=h.points.reduce((E,D)=>[E[0]+D[0]/h.points.length,0,E[2]+D[2]/h.points.length],[0,0,0]);o([w,S,[S[0],S[1]-y.thickness,S[2]],[w[0],w[1]-y.thickness,w[2]]],[w[0]+S[0]-2*L[0],0,w[2]+S[2]-2*L[2]],{...g,tone:"trim",colour:y.edgeColour})}}for(let h of r.ground.patches){let g=pl,_={layer:"out",tone:h.tone,sure:"photo",inside:!1,finish:h.finish,era:h.era},w=(E,D)=>{E.length>2&&o(c(E,r.ground.y+h.lift),[0,1,0],{..._,part:D})},S=pn(h.outline),L=re(re(S,E=>E[0]-g.x0),E=>g.x1-E[0]);w(re(re(L,E=>E[1]-g.z0),E=>g.z1-E[1]),"ground"),w(re(S,E=>g.x0-E[0]),"far ground"),w(re(S,E=>E[0]-g.x1),"far ground"),w(re(L,E=>g.z0-E[1]),"far ground"),w(re(L,E=>E[1]-g.z1),"far ground")}return{faces:t,steps:M,doors:e,panes:n,movers:i,...ml(t)}}var fr=2048;function fl(r){return r.part==="ground"?.09:r.part==="far ground"?20:r.tone==="neighbour"?.2:r.part==="pipe"||r.part==="far ground"?.3:r.layer==="roof"?.12:r.inside?r.part==="floor"||r.part==="wall"?.026:r.part==="handle"||r.part==="glass"?.05:r.part==="thing"?.02:.032:.06}var pl={x0:-16,x1:22,z0:-20,z1:26};function ml(r){for(let o of r){let a=fl(o);o.chart[2]=Math.max(2,Math.min(520,Math.ceil((o.box[2]-o.box[0])/a-1e-5))),o.chart[3]=Math.max(2,Math.min(520,Math.ceil((o.box[3]-o.box[1])/a-1e-5)))}let t=r.map((o,a)=>a).sort((o,a)=>r[a].chart[3]-r[o].chart[3]||r[a].chart[2]-r[o].chart[2]||o-a),e=0,n=0,i=0;for(let o of t){let a=r[o].chart,c=a[2]+2,l=a[3]+2;e+c>fr&&(e=0,n+=i,i=0),a[0]=e+1,a[1]=n+1,e+=c,i=Math.max(i,l)}let s=Math.ceil((n+i)/4)*4;return{atlas:[fr,s]}}var pr=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2];function gl(r,t,e=()=>!0){let n=[],i=[],s=[],o=[],a=[],c=[],l=[];return r.forEach((u,f)=>{if(!e(u))return;let[d,p,m,x]=u.box,[v,M,R,b]=u.chart;for(let y of u.polys){let h=n.length/3;for(let[g,_]of y){n.push(u.o[0]+u.u[0]*g+u.v[0]*_,u.o[1]+u.u[1]*g+u.v[1]*_,u.o[2]+u.u[2]*g+u.v[2]*_),i.push(...u.n);let w=pr(u.o,u.u)+g,S=pr(u.o,u.v)+_,L=u.grain?.shift??0;u.grain?.across?o.push(S+L,w+L*1.7):o.push(w+L,S+L*1.7),a.push((u.crop?.[0]??0)+(g-d)/(m-d)*((u.crop?.[1]??1)-(u.crop?.[0]??0)),(_-p)/(x-p)),s.push((v+(g-d)/(m-d)*R)/t[0],(M+(_-p)/(x-p)*b)/t[1]),l.push(f)}for(let[g,_,w]of Ln.triangulateShape(y.map(S=>new Jt(S[0],S[1])),[])){let S=Be([y[g],y[_],y[w]]);S>0?c.push(h+g,h+_,h+w):S<0&&c.push(h+g,h+w,h+_)}}}),{position:new Float32Array(n),normal:new Float32Array(i),uv:new Float32Array(s),place:new Float32Array(o),fit:new Float32Array(a),index:new Uint32Array(c),face:new Uint32Array(l)}}var _l=(r,t)=>r.era&&r.era!==t?void 0:{finish:r.in?.[t]?r.in[t].finish:r.finish,colour:r.in?.[t]?r.in[t].colour:r.colour};function yl(r){let t=2166136261;for(let e of[r.position,r.uv])for(let n=0;n<e.length;n++)t^=Math.round(e[n]*2e4+.2371),t=Math.imul(t,16777619);return(t>>>0).toString(16)}var xl={wall:"#e9e5dd",ceiling:"#f1eee8",floor:"#cbc5ba",trim:"#f4f2ed",stair:"#d3cdc2",fitting:"#dcd7cd",dark:"#2b2927",outer:"#d9d3c7",roof:"#a9a59d",grass:"#b3b5a2",paving:"#bdb8ae",road:"#a5a29b",neighbour:"#c6c0b5"};function vl(r,t,e){let n=Math.PI/180,i=-23.44*Math.cos((t+10)/365*2*Math.PI)*n,s=(t-81)/364*2*Math.PI,o=9.87*Math.sin(2*s)-7.53*Math.cos(s)-1.5*Math.sin(s),a=((e-12)*15+r.longitude+o/4)*n,c=r.latitude*n,l=Math.sin(c)*Math.sin(i)+Math.cos(c)*Math.cos(i)*Math.cos(a),u=-Math.cos(i)*Math.sin(a),f=Math.cos(c)*Math.sin(i)-Math.sin(c)*Math.cos(i)*Math.cos(a),d=r.facing*n,p=u*Math.sin(d)+f*Math.cos(d);return[u*Math.sin(d-Math.PI/2)+f*Math.cos(d-Math.PI/2),l,p]}var bl=[{id:"day",name:"Day",day:80,hours:10.25,lamps:!1,bake:{sun:[13,11.6,9.6],low:[1.25,1.3,1.35],high:[.72,.9,1.2],glow:[0,0,0]},expose:{inside:1.46,floor:.02,settle:.4,outside:.1,lift:.5,curve:1},sky:{zenith:"#3f7ad6",horizon:"#dbe6ef",cloud:"#ffffff",shade:"#b8c7e0",clouds:.55,sun:"#fff3e0",glow:.8,stars:0},glass:{seeIn:.74,bright:1,frostIn:[.78,.83,.86],frostOut:[.26,.3,.31],door:.09}},{id:"golden",name:"Golden hour",day:115,hours:18.25,lamps:!1,bake:{sun:[13.5,6.6,2.2],low:[.72,.56,.46],high:[.25,.33,.55],glow:[2.4,1.15,.42]},expose:{inside:1.3,floor:.012,settle:.12,outside:.165,lift:.3,curve:1},sky:{zenith:"#4a6bb5",horizon:"#f3c998",cloud:"#ffd7a3",shade:"#9e8fb8",clouds:.75,sun:"#ffb35c",glow:1.6,stars:0},glass:{seeIn:.66,bright:.75,frostIn:[.98,.8,.58],frostOut:[.34,.28,.24],door:.16}},{id:"night",name:"Night",day:115,hours:22,moon:[-.5,.75,-.3],lamps:!0,bake:{sun:[.021,.029,.05],low:[.007,.009,.016],high:[.004,.006,.014],glow:[0,0,0]},expose:{inside:1.1,floor:.004,settle:.32,outside:.62,lift:.0015,curve:.62},sky:{zenith:"#02040d",horizon:"#10152c",cloud:"#293357",shade:"#0d1226",clouds:.5,sun:"#9db8ff",glow:.18,stars:1},glass:{seeIn:.1,bright:.03,frostIn:[.045,.055,.1],frostOut:[.86,.66,.42],door:.95}}];var Ml=(r,t,e)=>r.lamps.filter(n=>(t.lamps||n.always)&&(!n.era||n.era===e)).map(n=>[...n.at,n.size,...n.light,...n.facing??[0,0,0]]);export{bl as TIMES,xl as TONES,dl as buildHome,yl as fingerprint,Ar as house,Ml as lampsAt,_l as madeOf,vl as sunDirection,gl as triangles};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
