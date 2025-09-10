<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 08:54:30
 * @LastEditTime: 2025-09-06 21:25:34
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\home\Body.vue
 *
-->
<script setup lang="ts">
import body01 from '@/assets/images/body01.png'
import body02 from '@/assets/images/body02.png'

import body03 from '@/assets/images/body03.png'
import body04 from '@/assets/images/body04.png'
import body05 from '@/assets/images/body05.png'
import body06 from '@/assets/images/body06.png'
import body07 from '@/assets/images/body07.png'
import body08 from '@/assets/images/body08.png'
import body09 from '@/assets/images/body09.png'
import body10 from '@/assets/images/body10.png'
import body12 from '@/assets/images/body12.png'
import router from '@/router'

import { computed, onMounted, ref, watch } from 'vue';
import {useI18n} from "vue-i18n";

const { t } = useI18n()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


// 病例数据集合
const caseData = [
    {
        title: t('肺常见病例'),
        image: body03,
        cases: [
            t('慢性阻塞性肺疾病 (COPD)'),
            t('支气管哮喘'),
            t('肺炎'),
            t('肺结核'),
            t('肺栓塞')
        ]
    },
    {
        title: t('心脏常见病例'),
        image: body04,
        cases: [
            t('冠状动脉疾病 (冠心病)'),
            t('心脏电活动异常导致的心跳节律或速率不规则'),
            t('心脏泵血功能下降，无法满足身体代谢需要'),
            t('心脏瓣膜病'),
            t('心肌病')
        ]
    },
    {
        title: t('肝脏常见病例'),
        image: body05,
        cases: [
            t('病毒性肝炎'),
            t('脂肪肝'),
            t('肝硬化'),
            t('肝细胞癌'),
            t('自身免疫性肝病')
        ]
    },
    {
        title: t('胃常见病例'),
        image: body06,
        cases: [
            t('慢性胃炎'),
            t('胃溃疡'),
            t('胃食管反流病'),
            t('胃癌'),
            t('功能性消化不良')
        ]
    },
    {
        title: t('肠道常见病例'),
        image: body07,
        cases: [
            t('炎症性肠病'),
            t('肠易激综合征'),
            t('结肠息肉'),
            t('结肠癌'),
            t('克罗恩病')
        ]
    },
    {
        title: t('泌尿常见病例'),
        image: body08,
        cases: [
            t('尿路感染'),
            t('肾结石'),
            t('慢性肾病'),
            t('前列腺增生'),
                         t('膀胱炎')
        ]
    },
]


const girl = {
    title: t('乳房常见病例'),
    image: body12,
    cases: [
        t('乳腺增生症'),
        t('急性乳腺炎'),
        t('乳腺纤维腺瘤'),
        t('乳腺囊肿'),
        t('乳腺癌')
    ]
}


const genderText = ref('男生')
const genderIndex = ref(1)
const onSwitchGender = (index: number, text?: string) => {
    if(text) {
        genderText.value = text
    }
    
    if (index < 2) {
        onCase()
    }

    genderIndex.value = index
}


// 穴位
const acupoint = [
    { // 头
        title: '',
        image: '',
        cases: [
            t('百会穴'),
            t('头维穴'),
            t('四百穴'),
            t('攒竹穴'),
            t('太阳穴'),
            t('水沟穴'),
            t('迎春穴'),
        ] 
    }, {  // 身
        title: '',
        image: '',
        cases: [
            t('扶突穴'),
            t('天突穴'),
            t('膻种穴'),
            t('鸠尾穴'),
            t('期门穴'),
            t('不容穴'),
            t('章门穴'),
            t('中院穴'),
        ]
    }, {  // 左手
        title: '',
        image: '',
        cases: [
            t('中府穴'),
            t('曲池穴'),
            t('中极穴'),
            t('神门穴'),
            t('劳宫穴'),
        ]
    }, { // 右手
        title: '',
        image: '',
        cases: [
            t('中府穴'),
            t('曲池穴'),
            t('中极穴'),
            t('神门穴'),
            t('劳宫穴'),
        ]
    }, { // 左腿
        title: '',
        image: '',
        cases: [
            t('血海穴'),
            t('阴陵泉穴'),
            t('足三里穴'),
            t('丰隆穴'),
            t('三阴交血'),
            t('足临泣穴'),
            t('太冲穴'),
        ]
    },  { // 右腿
        title: '',
        image: '',
        cases: [
            t('血海穴'),
            t('阴陵泉穴'),
            t('足三里穴'),
            t('丰隆穴'),
            t('三阴交血'),
            t('足临泣穴'),
            t('太冲穴'),
        ]
    },
]



// (genderIndex == 0 ? [...caseData, girl] : caseData)"

const currentCaseData = computed(()=> {
    switch(genderIndex.value) {
        case 0:
            return [...caseData, girl]
        case 1:
            return caseData
        case 2:
            return acupoint
        default: 
            return []  
    }
})


const active = ref()
const onCase = (e?: any, index?: number) => {

    const svgList = document.getElementsByClassName('svgCls')
    for (const x of svgList) {
        x.innerHTML = ""
    }

    if (!e) {
        active.value = null
        return
    }

    if (isMobile.value) {
        return
    }

    if (index) {
        active.value = index - 1
    }

    drawLine(e.srcElement)
};


const drawLine = (div1: any) => {
    const div2 = document.getElementById('modal') as Element;

    // 检查必要的元素是否存在
    if (!div1 || !div2) {
        console.warn('必要的DOM元素不存在，无法绘制连线');
        return;
    }

    const ratio = Number(localStorage.getItem('ratio'))


    // 创建SVG元素
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none'; // 防止SVG拦截鼠标事件
    svg.classList.add('svgCls')


    // 创建连线
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('stroke', 'white');
    line.setAttribute('stroke-width', (2 / ratio) + '');

    // 创建起点圆点
    const dot1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot1.setAttribute('r', (4 / ratio) + '');
    dot1.setAttribute('fill', 'white');

    // 创建终点圆点
    const dot2 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot2.setAttribute('r', (4 / ratio) + '');
    dot2.setAttribute('fill', 'white');

    // 添加到SVG
    svg.appendChild(line);
    svg.appendChild(dot1);
    svg.appendChild(dot2);
    document.body.appendChild(svg);

    // 更新连线位置函数
    function updateConnector() {
        // 检查元素是否存在
        if (!div1 || !div2) {
            return;
        }

        const rect1 = div1.getBoundingClientRect();
        const rect2 = div2.getBoundingClientRect();

        // 计算中心点
        const x1 = rect1.left + rect1.width / 2;
        const y1 = rect1.top + rect1.height / 2;
        const x2 = rect2.left;
        const y2 = rect2.top + rect2.height / 2;

        // 设置连线位置
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2 + '');
        line.setAttribute('y2', y2 + '');

        // 设置圆点位置
        dot1.setAttribute('cx', x1);
        dot1.setAttribute('cy', y1);
        dot2.setAttribute('cx', x2 + '');
        // dot2.setAttribute('cy', y2);
    }

    // 初始更新
    updateConnector();

    // 窗口大小变化时重新计算
    window.addEventListener('resize', () => {
        if (svg.innerHTML) {
            svg.innerHTML = ''

            active.value = null

            // if (active.value) {
            //     setTimeout(() => {
            //         drawLine(div1)
            //     }, 1000);
            // }
        }
    });


    const main = document.getElementById('main')
    main?.addEventListener('scroll', function () {
        if (svg.innerHTML) {
            svg.innerHTML = ''

            active.value = null

            // if (active.value) {
            //     setTimeout(() => {
            //         drawLine(div1)
            //     }, 1000);
            // }
        }
    });
}


const itemIndex = ref()


// 跳转至 ai问诊
const toOnlineConsultation = (keywords: string) => {
    // itemIndex.value = index

    router.push({
        name: '在线问诊',
        query: {
            keywords
        }
    })
}


const InviteModalRef = ref()
const onInviteModal = ()=> {
    InviteModalRef.value.show()
}



</script>


<template>
    <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">
        <div class="flex flex-direction align-center mx-20" style="font-size: 30px; font-weight: bold;">
            <div class="flex text-center">
                <div>{{ t('哪里不舒服？点击身体部位，常见问题解答！') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-weight: normal; line-height: 32px; margin-top: 20px;">
                <div class="btn-wrapper">
                    <div :class="['btn-item', genderIndex == 1 ? 'btn-active' : '']" @click="onSwitchGender(1)">
                        <img src="@/assets/images/body15.png" :height="15" alt="" srcset="" style="margin-right: 4px;">
                        <span>{{ t('我是男生') }}</span>
                    </div>
                    <div :class="['btn-item', genderIndex == 0 ? 'btn-active' : '']" @click="onSwitchGender(0)">
                        <img src="@/assets/images/body16.png" :height="15" alt="" srcset="" style="margin-right: 4px;">
                        <span>{{ t('我是女生') }}</span>
                    </div>
                    <div :class="['btn-item', genderIndex == 2 ? 'btn-active' : '']" @click="onSwitchGender(2)">{{ t('人体经络') }}
                    </div>
                </div>
            </div>
        </div>

        <div
            style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 60px; box-sizing: border-box; position: relative;">

            <!-- <div v-if="genderIndex < 2"
                style="width: 178px; height: 98px; position: absolute; bottom: -15px; left: 40%; background-size: contain; background-repeat: no-repeat;box-sizing: border-box;"
                :style="{ backgroundImage: `url(${body10})` }">
                <img :src="body09" style="width: 100%; height: 100%; margin-top: -10px;">
            </div> -->
			<div v-if="genderIndex < 2" class="absolute flex justify-center" style="bottom: -70px;right: -15px;;height: 200px;width: 100%;">
				<img class="absolute" src="@/assets/images/body091.png" style="width: 358px; height: 150px;">
				<img class="absolute" src="@/assets/images/body-bg-1.png" style="width: 100%; height: 204px;">
			</div>

            <div v-if="genderIndex == 1" class="body">
                <img v-for="i in caseData.length" :src="body02" :width="32" alt="" :class="[`pos${i}`]"
                    style="position: absolute;" @mouseenter="onCase($event, i)">
            </div>


            <div v-else-if="genderIndex == 0" class="body0">
                <img v-for="i in (caseData.length + 1)" :src="body02" :width="32" alt="" :class="[`pos2${i}`]"
                    style="position: absolute;" @mouseenter="onCase($event, i)">
            </div>

            <div v-else="genderIndex == 2" :class="['body2', genderText == '男生' ? 'body-a1' : 'body-a0']">
                <!-- <video src="@/assets/v001.mp4" autoplay loop style="width: 100%; height: 100%;"></video> -->
            </div>

            <!-- <div v-else="genderIndex == 2" class="body2">
                <video src="@/assets/v001.mp4" autoplay loop style="width: 100%; height: 100%;"></video>
            </div> -->

            <div id="modal" @mouseleave="onCase(null)">
                <div v-for="(item, i) in (genderIndex == 0 ? [...caseData, girl] : caseData)" :key="i">
                    <div v-show="active == i" class="case-modal">
                        <div class="img-wrapper">
                            <div class="img-content" :style="{ backgroundImage: `url(${item.image})` }"></div>
                        </div>

                        <div style="font-size: 20px; font-weight: bold; margin: 10px 0 20px 0;">{{ item.title }}</div>

                        <div
                            style="font-size: 14px; width: 100%; flex: 1; display: flex; flex-direction: column; justify-content: space-between; ">
                            <div v-for="(text, index) in item.cases"
                                :class="['list-item', itemIndex == index ? 'list-item-active' : '']"
                                @click="toOnlineConsultation(text)">
                                <div>{{ text }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
		<div class="invite" style="border: 1px solid rgb(60, 89, 186,0.3); border-radius: 20px;width: auto;height: auto;">
		    <div class="flex align-center">
		        <img src="@/assets/images/body14.png" :width="165" alt="" style="margin-right: 30px;">
		
		        <div style="font-size: 26px;">{{ t('邀请好友获得HAN代币和分润') }}
		            <!-- <span style="color: rgba(40, 86, 250, 1);">{{ t('铸造NFT') }}</span> -->
		        </div>
		        <div style="font-size: 16px; color: #989AA9;"></div>
		    </div>
		
		    <!-- @click="onNftModal" -->
		
		    <!-- ex-button animation-dd -->
		
		    <!-- border-radius: 50px; opacity: 0; -->
		    <el-button class="ex-button"
		        style="width: 230px; height: 62px; font-size: 22px; border-radius: 50px;" @click="onInviteModal">{{ t('去邀请好友') }}</el-button>
		</div>
    </div>

    <div v-else class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;" >

        <div class="flex flex-direction align-center" style="font-size: 30px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('哪里不舒服？点击身体部位，常见问题解答！') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-weight: normal; line-height: 20px; margin-top: 20px;">
                <div class="btn-wrapper">
                    <div :class="['btn-item', genderIndex == 1 ? 'btn-active' : '']" @click="onSwitchGender(1, '男生')">
                        <img src="@/assets/images/body15.png" :height="15" alt="" srcset="" style="margin-right: 4px;">
                        <span>{{ t('我是男生') }}</span>
                    </div>
                    <div :class="['btn-item', genderIndex == 0 ? 'btn-active' : '']" @click="onSwitchGender(0, '女生')">
                        <img src="@/assets/images/body16.png" :height="15" alt="" srcset="" style="margin-right: 4px;">
                        <span>{{ t('我是女生') }}</span>
                    </div>
                    <div :class="['btn-item', genderIndex == 2 ? 'btn-active' : '']" @click="onSwitchGender(2)">
                        {{ t('人体经络')}}
                    </div>
                </div>
            </div>
        </div>

        <div  class="body-bg"
            style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 120px; box-sizing: border-box; position: relative;" @mouseleave="onCase(null)">

            <div v-if="genderIndex < 2"
                style="width: 178px; height: 98px; position: absolute; bottom: 0; left: 884px; background-size: contain; background-repeat: no-repeat;box-sizing: border-box;"
                :style="{ backgroundImage: `url(${body10})` }">
                <img :src="body09" style="width: 100%; height: 100%; margin-top: -10px;">
            </div>

            <div v-if="genderIndex == 1" class="body">
                <img v-for="i in caseData.length" :src="body02" :width="32" alt="" :class="[`pos${i}`, 'animation']"
                    style="position: absolute;" @mouseenter="onCase($event, i)">
            </div>


            <div v-else-if="genderIndex == 0" class="body0">
                <img v-for="i in (caseData.length + 1)" :src="body02" :width="32" alt="" :class="[`pos2${i}`, 'animation']"
                    style="position: absolute;" @mouseenter="onCase($event, i)">
            </div>

            <div v-else="genderIndex == 2" :class="['body2', genderText == '男生' ? 'body-a1' : 'body-a0']">

                <div v-for="i in acupoint.length" :key="i"
                    :class="[`point${i}`, 'party3', 'animation']" style="position: absolute;"  @mouseenter="onCase($event, i)">
                
                    <img src="@/assets/images/body02a.png" :width="32" alt="" />
                </div>

                <!-- <video src="@/assets/v001.mp4" autoplay loop style="width: 100%; height: 100%;"></video> -->
            </div>

            <div id="modal" @mouseleave="onCase(null)">
                <div v-for="(item, i) in currentCaseData" :key="i">
                    <div v-show="active == i" class="case-modal">
                        <div v-if="item.title">
                            <div class="img-wrapper">
                                <div class="img-content" :style="{ backgroundImage: `url(${item.image})` }"></div>
                            </div>

                            <div style="font-size: 20px; font-weight: bold; margin: 10px 0 20px 0; text-align: center;">{{ item.title }}</div>
                        </div>
                        <div
                            style="font-size: 14px; width: 100%; flex: 1; display: flex; flex-direction: column; ">
                            <div v-for="(text, index) in item.cases"
                                :class="['list-item', itemIndex == index ? 'list-item-active' : '']"
                                style="margin-bottom: 12px;"
                                @click="toOnlineConsultation(text)">
                                <div>· {{ text }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="invite" style="border: 1px solid rgb(60, 89, 186,0.3); border-radius: 20px;">
            <div class="flex align-center">
                <img src="@/assets/images/body14.png" :width="165" alt="" style="margin-right: 30px;">

                <div style="font-size: 26px;">{{ t('邀请好友获得HAN代币和分润') }}
                    <!-- <span style="color: rgba(40, 86, 250, 1);">{{ t('铸造NFT') }}</span> -->
                </div>
                <div style="font-size: 16px; color: #989AA9;"></div>
            </div>

            <!-- @click="onNftModal" -->

            <!-- ex-button animation-dd -->

            <!-- border-radius: 50px; opacity: 0; -->
            <el-button class="ex-button"
                style="width: 230px; height: 62px; font-size: 22px; border-radius: 50px;" @click="onInviteModal">{{ t('去邀请好友') }}</el-button>
        </div>
    </div>

    <!-- 邀请弹窗 -->
    <InviteModal ref="InviteModalRef" />
</template>


<style lang="css" scoped>
.body-bg{
		background-image: url('@/assets/images/bg02.png');
		background-size: cover;
		background-repeat: no-repeat;
}
	
.invite {
    width: 1200px;
    height: 132px;
    margin: 100px auto 0 auto;
    background-color: #000000;
    border-radius: 32px;
    background-image: url('@/assets/images/body13.png');
    background-size: contain;
    background-position: center center;
    background-repeat: no-repeat;
    padding: 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

::v-deep(.ex-button) {
    background: #2856FA;
    border: none;
    color: #FFF;
}

.btn-wrapper {
    width: 342px;
    height: 48px;
    background-color: rgba(32, 35, 45, 0.6);
    border-radius: 50px;
    font-size: 16px;
    display: flex;
    padding: 10px;
    box-sizing: border-box;
    align-items: center;
    text-align: center;
    cursor: pointer;
}

.btn-item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
	height: 40px;
	line-height: 20px;
}

.btn-item:hover {
    background-color: rgba(40, 86, 250, 1);
    color: #FFF;
    border-radius: 50px;
}

.btn-active {
    background-color: rgba(40, 86, 250, 1);
    color: #FFF;
    border-radius: 50px;
}

.body {
    width: 440px;
    height: 800px;
    background-image: url('@/assets/images/body01.png');
    background-size: cover;
    background-repeat: no-repeat;
    position: relative;
}

.body0 {
    width: 420px;
    height: 800px;
    background-image: url('@/assets/images/body11.png');
    background-size: cover;
    background-repeat: no-repeat;
    position: relative;
}


.body2 {
    width: 420px;
    height: 800px;
    /* background-image: url('@/assets/images/body11.png'); */
    /* background-size: cover; */
    /* background-repeat: no-repeat; */
    /* position: relative; */
}

.body-a1 {
    background-image: url('@/assets/images/body001.png');
    background-size: cover;
    background-repeat: no-repeat;
    position: relative;
}

/* .body-a1:hover {
    background-image: url('@/assets/images/body001a.png');
} */

.body-a0 {
    background-image: url('@/assets/images/body002.png');
    background-size: cover;
    background-repeat: no-repeat;
    position: relative;
}

/* .body-a0:hover {
    background-image: url('@/assets/images/body002a.png');
} */

#modal {
    width: 380px;
    height: 450px;
    position: absolute;
    top: 130px;
    right: 300px;
}

.case-modal {
    width: 380px;
    height: 450px;
    border: 1px solid rgba(131, 158, 255, 0.8);
    background-color: rgba(24, 37, 119, 0.4);
    border-radius: 15px;
    padding: 15px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.case-modal .img-wrapper {
    width: 110px;
    height: 110px;
    box-shadow: 0rem 0.19rem 1.56rem rgba(88, 125, 255, 0.8) inset;
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.img-content {
    width: 100%;
    height: 100%;
    background-position: center center;
    background-size: contain;
    background-repeat: no-repeat;
}


.list-item {
    height: 40px;
    background-color: rgba(107, 114, 160, 0.2);
    border-radius: 5px;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    cursor: pointer;
}

.list-item:hover {
    background-color: #2856fa;
}

.list-item-active {
    background-color: #2856fa;
}

.pos1 {
    top: 180px;
    left: 250px;
    cursor: pointer;

}

.pos2 {
    top: 200px;
    left: 220px;
    cursor: pointer;
}

.pos3 {
    top: 242px;
    left: 200px;
    cursor: pointer;
}

.pos4 {
    top: 272px;
    left: 246px;
    cursor: pointer;
}

.pos5 {
    top: 336px;
    left: 220px;
    cursor: pointer;
}

.pos6 {
    top: 408px;
    left: 220px;
    cursor: pointer;
}


.pos21 {
    top: 150px;
    left: 190px;
    cursor: pointer;
}

.pos22 {
    top: 180px;
    left: 220px;
    cursor: pointer;
}

.pos23 {
    top: 230px;
    left: 200px;
    cursor: pointer;
}

.pos24 {
    top: 245px;
    left: 235px;
    cursor: pointer;
}

.pos25 {
    top: 290px;
    left: 220px;
    cursor: pointer;
}

.pos26 {
    top: 360px;
    left: 220px;
    cursor: pointer;
}

.pos27 {
    top: 185px;
    left: 245px;
    cursor: pointer;
}


.point1 {
    top: 5px;
    left: 187px;
    cursor: pointer;
    width: 90px; 
    height: 110px; 
}

.point2 {
    top: 125px;
    left: 165px;
    cursor: pointer;
    width: 130px; 
    height: 300px; 
}

.point3 {
    top: 140px;
    left: 122px;
    cursor: pointer;
    width: 40px; 
    height: 330px; 
}

.point4 {
    top: 140px;
    left: 300px;
    cursor: pointer;
    width: 40px; 
    height: 330px; 
}

.point5 {
    top: 430px;
    left: 165px;
    cursor: pointer;
    width: 60px; 
    height: 340px; 
}

.point6 {
    top: 430px;
    left: 235px;
    cursor: pointer;
    width: 60px; 
    height: 340px; 
}

.animation:hover {
    animation: scale infinite 2s;
}

.party3 {
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
}

@keyframes scale {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(0.6);
    }

    100% {
        transform: scale(1);
    }
}

</style>
