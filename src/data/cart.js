import {ref} from "vue"

export const cart = ref([])

export const addCart = (product)=>{

const index = cart.value.findIndex(i=>i.id===product.id)

if(index>-1){
cart.value[index].qty++
}else{
cart.value.push({
...product,
qty:1
})
}

}