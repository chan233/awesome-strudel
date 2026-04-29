setcpm(120/4)

const ins = "piano"

const drum = s("bd").struct(`[[x ~ x ~]!3 [x ~ x*2 ~]]/4`)
  .lpf(300)
  .gain(.8)
  ._scope()
const snare= s("sd").struct(`~ x ~ x~`)

const hh =s("hh!8").gain(".8 .7 .8 .7")

const chord = n(
`
[[e2 e3]!4 [c2 c3]!4  <[a1 a2]!4 [g1 g2]!4>!4 [b1 b2]!4]/4
`
)
const m2 =n(
`
[
[e4 a4!2 b4@2 a4 b4 e4 g4 a4 b4 a4 b4@4]
[a4!2 b4 a4!2 b4 e4 g4 a4 b4 e4@2 a4@4 -] 
[a4 b4@2 a4 b4 e4 g4 a4 b4 b3@2 b4@4 -] 
[a4!2 b4 a4!2 b4 e4 g4 a4 b4 g4@2 a4@4]
]/4
`
).release(1.5)
const m1 =n(
`
[[
[b4@3 b4@2 b4@1 b4@2] 
[b4@3 b4@2 b4@1 b4@2] 
[b4@2 c5@1 b4@4 ~] 
[d5!4 g4@2 a4@2] 
[b4@3 d5@2 b4!3]
[b4@2 a4@2 b4@2 c5@2] 
[c5@3 ~ b4@2 b4!2] 
[b4!2 b4@2 b4!2 c5!2]
]/2
]/4
`
) .release(1.5)



 

let drumset = stack(
drum,
snare,
hh,
)

let mm1 = stack(
chord,
m1
).s(ins).scale("e:minor") 
.room(1).roomsize(.5).rel(".2 .3 .3 .2")
._pianoroll()
let mm2 = stack(

chord,
m2
).s(ins).scale("e:minor") 
.room(1).roomsize(.5).rel(".2 .3 .3 .2")
._pianoroll()
let setction1 = stack(
  drumset,
  mm1,
)

let setction2 = stack(
  drumset,
  mm2,
)
arrange(
  
[4, drumset] ,
[32, setction1] ,
[16, setction2] ,
[4, drumset] ,
  
).cpm(120/4)//.scope()




