import {Router} from "express" //desestructuracion {Router}

const router=Router()

var artistas=["Van Gog","Bethoven","Mozart","Da Vinci","Vivald"]

router.get("/",(req,res)=>{
	res.render("home",{artistas})
})

router.get("/info/:c/:texto",(req,res)=>{
	var c=req.params.c
	var texto=req.params.texto
	console.log(c)
	res.render("info",{c,texto})
})

export default router