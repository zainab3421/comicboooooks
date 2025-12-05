AFRAME.registerComponent("comicbook",{
    schema: {
        pages:{type:'array',default:[
            {page:'page1'},{page:'page2'},{page:'page3'},{page:'page4'},{page:'page5'}
        ]},
        addIndex:{type:'int',default:0},
    },
    init:function(){
        var pageEntity = this.pageEntity = document.querySelector('[layer]')
        var addIndex = this.data.addIndex
        window.addEventListener("keydown",(e)=>{
            if (e.key === "ArrowRight" & addIndex < 4){
                addIndex += 1
                this.turnPage(addIndex)
            }
            if (e.key === "ArrowLeft" & addIndex > 0){
                addIndex -= 1
                this.turnPage(addIndex)
            }
        });
    },
    turnPage: function(addIndex){
        var pageId = this.data.pages[addIndex].page
        this.pageEntity.setAttribute("layer","src","#"+pageId)
    }
})
