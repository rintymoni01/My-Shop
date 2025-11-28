import React from 'react';

const TooltipButton = ({position="bottom", colors=["bg-red-700","bg-yellow-700","bg-green-700"]}) => {
    const positionClasses ={
        bottom:{
            tooltip:"bottom-full left-1/2 -translate-x-1/2 mb-3",
            arrow:"left-1/2 -translate-x-1/2 -bottom-2 border-1"
        }
    };

    return (
        <div>
           <div className="relative  group">
  <button className="relative p-2 rounded-full bg-white/25 text-xl border">
    
    {/* Tooltip */}
    <div className={`absolute hidden group-hover:flex p-2 rounded-lg bg-white/25 shadow-md 
              space-x-2 items-center ${positionClasses[position].tooltip}`}>
                {
                    colors.map((color,index)=>(
                        <div key={index} className={`size-4 ${color} border border-white rounded-full`}>


                        </div>
                     ) )
                }

      

      {/* Tooltip Arrow */}
      <div className={`absolute ${positionClasses[position].arrow} w-0 h-0 
                      border-l-8 border-l-transparent border-r-8 border-r-transparent 
                      border-t-8 border-t-white/35`}></div>
                     
    </div>

  </button>
</div>
        </div>
    );
};

export default TooltipButton;