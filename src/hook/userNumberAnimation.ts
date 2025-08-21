/*
 * @Author: JiangYK
 * @Date: 2025-08-20 23:39:40
 * @LastEditTime: 2025-08-20 23:47:32
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\hook\userNumberAnimation.ts
 * 
 */

type NumberAnimationOption = {
    from: number;
    to: number;
    duration: number,
    onProgress?: (v: number) => void
}

export const userNumberAnimation = (options: NumberAnimationOption)=> {
    const { from , to, duration, onProgress } = options
    let value:number = from

    const speed = (to - from) / duration
    const startTime = Date.now()
    const run = ()=>{
        const t = Date.now() - startTime
        if(t >= duration) {
            value = to
            onProgress?.(value)
            return
        }

        value = from + t * speed;
        onProgress?.(value)

        requestAnimationFrame(run)
    }
    run()
}