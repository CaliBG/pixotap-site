import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react'

const base = import.meta.env.BASE_URL
const asset = (file: string) => `${base}media/${file}.webp`
const downloads = 'https://pixotap.com/zh/download/'
const ease = [0.25, 0.1, 0.25, 1] as const

const productImages = {
  island: { file: 'island', alt: '灵动岛展开后显示文件暂存、项目标签和下一步待办' },
  workbench: { file: 'workbench', alt: '深色工作台中的项目标签、工作清单、学习计划和上次回顾' },
  checkpoint: { file: 'checkpoint', alt: 'PixoTap 的断点记录与下一步' },
  voice: { file: 'voice', alt: '语音聊一聊的输入波形、等待状态和回复卡片' },
  companions: { file: 'companions', alt: '五款不同轮廓与配色的 PixoTap 伙伴' },
}

const features = [
  ['保存工作断点', '开始工作时打开记录，离开前保存断点，把这次推进的进度留给下次。'],
  ['AI 回顾与下一步', '梳理已完成的工作、遇到的卡点和下一步，回来时可以直接接着做。'],
  ['项目工作台', '用网页式标签切换项目，把工作清单、历史回顾和相关资料放在一起。'],
  ['灵动岛与桌面伙伴', '在屏幕顶部查看进度、继续工作，挑一只你喜欢的桌面伙伴。'],
  ['语音聊一聊', '按下快捷键说出问题，在灵动岛查看回复，也可以到工作台查看详情。'],
]

const scenes = [
  { type: '灵动岛', title: '在屏幕顶部继续工作', text: '查看上次记录、下一步和文件暂存，或打开当前项目的工作台。', image: productImages.island },
  { type: '工作台', title: '把进度和资料归到同一个项目', text: '像切换浏览器标签一样切换项目，点开模块就能查看详情。', image: productImages.workbench },
  { type: '语音聊一聊', title: '按下快捷键，说出你的问题', text: '说完后直接在灵动岛看回复，也可以打开工作台里的对话详情。', image: productImages.voice },
]

type ProductImage = (typeof productImages)[keyof typeof productImages]

function Brand() {
  return <a href="#top" className="brand" aria-label="PixoTap 首页">
    <img src={`${base}mark.svg`} alt="" width="28" height="28" />
    <span>PixoTap</span>
  </a>
}

function DownloadLink({ className = '' }: { className?: string }) {
  return <a className={`download-link ${className}`} href={downloads}>
    <ArrowDownToLine size={17} aria-hidden="true" />
    <span>下载 PixoTap</span>
    <ArrowUpRight size={17} className="download-arrow" aria-hidden="true" />
  </a>
}

function Reveal({ children, delay = 0, from = 24, className }: {
  children: ReactNode
  delay?: number
  from?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  return <motion.div
    className={className}
    initial={reduced ? false : { opacity: 0, y: from }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '35px' }}
    transition={{ duration: 0.68, delay, ease }}
  >{children}</motion.div>
}

function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 115, damping: 18, mass: 0.65 })
  const smoothY = useSpring(y, { stiffness: 115, damping: 18, mass: 0.65 })

  function followPointer(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse' || !stage.current) return
    const box = stage.current.getBoundingClientRect()
    const deltaX = event.clientX - (box.left + box.width / 2)
    const deltaY = event.clientY - (box.top + box.height / 2)
    const distance = Math.hypot(deltaX, deltaY)
    const reach = box.width * 0.83
    const strength = Math.max(0, 1 - distance / reach)
    x.set(deltaX * strength * 0.48)
    y.set(deltaY * strength * 0.48)
  }

  return <header className="hero" id="top" onPointerMove={followPointer} onPointerLeave={() => { x.set(0); y.set(0) }}>
    <Reveal className="hero-nav wide-shell" from={-16}>
      <Brand />
      <nav aria-label="网站导航">
        <a href="#about">产品</a>
        <a href="#features">功能</a>
        <a href="#interface">界面</a>
      </nav>
      <a className="nav-download" href={downloads}>下载 <ArrowUpRight size={15} aria-hidden="true" /></a>
    </Reveal>

    <div className="hero-composition">
      <Reveal className="hero-word-wrap" delay={0.12}>
        <h1 className="hero-word gradient-text">PIXOTAP</h1>
      </Reveal>
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="hero-rules" aria-hidden="true" />
      <div className="hero-art-stage" ref={stage}>
        <Reveal delay={0.35} from={32}>
          <motion.img
            className="hero-mascot"
            src={asset('cler-hero')}
            alt="PixoTap 的蓝色桌面伙伴 Cler"
            width="864"
            height="864"
            fetchPriority="high"
            style={reduced ? undefined : { x: smoothX, y: smoothY }}
          />
        </Reveal>
      </div>
    </div>

    <div className="hero-bottom wide-shell">
      <Reveal className="hero-intro" delay={0.25}>
        <p className="hero-tagline">切走，再回来。<br />思路还在。</p>
        <p className="hero-summary">为每个项目留住进度、材料和下一步。</p>
      </Reveal>
      <a className="explore" href="#about" aria-label="了解 PixoTap"><ArrowDown size={19} aria-hidden="true" /></a>
      <Reveal className="hero-action" delay={0.38}>
        <DownloadLink />
        <p>适用于 macOS、Windows、Linux 和 Android</p>
      </Reveal>
    </div>
  </header>
}

function ProductRail() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const right = useTransform(scrollYProgress, [0, 1], ['-156px', '30px'])
  const left = useTransform(scrollYProgress, [0, 1], ['14px', '-183px'])
  const { island, workbench, checkpoint, voice, companions } = productImages
  const rows = [
    { items: [companions, island, workbench, checkpoint], x: right },
    { items: [checkpoint, voice, companions, island], x: left },
  ]
  return <section ref={ref} className="product-rail" aria-label="PixoTap 界面与桌面伙伴预览">
    {rows.map((row, index) => (
      <motion.div className="rail-row" key={index} style={reduced ? undefined : { x: row.x }}>
        {row.items.map((image) => (
          <img key={image.file} src={asset(image.file)} alt="" loading="lazy" decoding="async" width="1280" height="780" />
        ))}
      </motion.div>
    ))}
  </section>
}

function ScrollCharacter({ character, progress, start, end }: {
  character: string
  progress: MotionValue<number>
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.34, 1])
  return <motion.span style={{ opacity }}>{character}</motion.span>
}

function About() {
  const paragraph = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: paragraph, offset: ['start 0.9', 'end 0.55'] })
  const copy = '工作随时会被打断。PixoTap 帮你记下上次做到哪、遇到了什么问题、回来该先做什么。'
  const characters = Array.from(copy)

  return <section className="about narrow-shell" id="about">
    <div className="about-rings" aria-hidden="true"><span /><span /><span /></div>
    <Reveal><p className="section-label">产品</p></Reveal>
    <Reveal delay={0.08}><h2 className="about-title gradient-text">把工作留在<br />能接着做的地方。</h2></Reveal>
    <p className="about-copy" ref={paragraph}>
      <span className="sr-only">{copy}</span>
      <span aria-hidden="true">
        {reduced ? copy : characters.map((character, index) => (
          <ScrollCharacter
            key={index}
            character={character}
            progress={scrollYProgress}
            start={index / characters.length * 0.91}
            end={index / characters.length * 0.91 + 0.09}
          />
        ))}
      </span>
    </p>
    <Reveal delay={0.12}><a className="inline-link" href="#features">查看功能 <ArrowRight size={18} aria-hidden="true" /></a></Reveal>
  </section>
}

function Features() {
  return <section className="feature-section" id="features">
    <div className="wide-shell feature-layout">
      <Reveal className="feature-intro">
        <p className="section-label">功能</p>
        <h2>记录。<br />接着做。</h2>
      </Reveal>
      <ol className="feature-list">
        {features.map(([title, text], index) => (
          <li key={title}>
            <Reveal className="feature-row" delay={index * 0.045}>
              <span className="feature-number" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
}

function SceneCard({ scene, index, progress, onPreview }: {
  scene: (typeof scenes)[number]
  index: number
  progress: MotionValue<number>
  onPreview: (image: ProductImage) => void
}) {
  const reduced = useReducedMotion()
  const start = index / scenes.length
  const scale = useTransform(progress, [start, 1], [1, 1 - (scenes.length - index - 1) * 0.035])

  return <article className="scene" id={scene.image.file}>
    <motion.div className="scene-inner" style={reduced ? undefined : { scale }}>
      <div className="scene-content">
        <p className="scene-type">{scene.type}</p>
        <h3>{scene.title}</h3>
        <p className="scene-description">{scene.text}</p>
        <button className="preview-button" type="button" onClick={() => onPreview(scene.image)}>
          查看大图 <Maximize2 size={15} aria-hidden="true" />
        </button>
      </div>
      <div className="scene-image">
        <img src={asset(scene.image.file)} alt={scene.image.alt} loading="lazy" decoding="async" width="1280" height="780" />
      </div>
    </motion.div>
  </article>
}

function Interface() {
  const stack = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [preview, setPreview] = useState<ProductImage | null>(null)
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] })

  function openPreview(image: ProductImage) {
    setPreview(image)
    dialog.current?.showModal()
  }

  return <section className="interface-section" id="interface">
    <div className="wide-shell">
      <Reveal className="interface-heading">
        <p className="section-label">界面</p>
        <h2 className="gradient-text">看看它怎么用。</h2>
        <p>以下展示 macOS 试验版界面，功能以下载版本为准。</p>
      </Reveal>
      <div className="scene-stack" ref={stack}>
        {scenes.map((scene, index) => (
          <SceneCard key={scene.type} scene={scene} index={index} progress={scrollYProgress} onPreview={openPreview} />
        ))}
      </div>
    </div>
    <dialog
      ref={dialog}
      className="image-dialog"
      aria-label="PixoTap 界面大图"
      onClose={() => setPreview(null)}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
    >
      <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label="关闭大图" type="button" autoFocus>
        <X size={22} aria-hidden="true" />
      </button>
      {preview && <img src={asset(preview.file)} alt={preview.alt} width="1280" height="780" />}
    </dialog>
  </section>
}

function Footer() {
  return <footer className="footer wide-shell">
    <div className="footer-main">
      <h2>回来，接着做。</h2>
      <DownloadLink />
    </div>
    <div className="footer-bottom">
      <Brand />
      <nav aria-label="更多产品信息">
        <a href="https://pixotap.com/zh/docs/">使用文档 <ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href="https://pixotap.com/zh/privacy/">隐私政策 <ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
    </div>
  </footer>
}

export function App() {
  return <main>
    <a className="skip-link" href="#about">跳到主要内容</a>
    <Hero />
    <ProductRail />
    <About />
    <Features />
    <Interface />
    <Footer />
  </main>
}
