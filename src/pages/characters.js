import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '找步点', owner: '于佳宜 · 南江大学', color: '#A9852D', soft: '#F7F0DC' },
  { name: '调光', owner: '苏晚 · 402', color: '#4F6B7A', soft: '#EAF0F3' },
  { name: '记账', owner: '王恒之 · 北京', color: '#567D8C', soft: '#EAF1F3' },
  { name: '递手', owner: '何棠 · 省城体院', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识南江大学新闻传播学类 2038 级 1 班的于佳宜、402 宿舍的邱天、温以宁、苏晚，班长陈屿、体育委员邵一舟、校报编辑白露，还有只在群视频和寒暑假里出现的四叶草老队员，与《佳宜时光》大学篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>四张床，一个群</h1>
            <p class="characters-hero__subtitle">九月一日，于佳宜一个人拖着箱子走进南江大学东门。梅园 7 栋 402 住进四个陌生人：重庆的邱天、苏州的温以宁、兰州的苏晚。她们共用一间卫生间、一盏熄灯后的台灯，和一台藏在羽绒服下面的电煮锅。校报编辑部在老图书馆东侧的小楼，白露的红笔在那儿等；四叶草六个人散到四面八方，只剩每周日晚八点，回到同一块屏幕里。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 新集合点：每周日晚八点，群视频</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/1">读《报到》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">那天爸爸把箱子送到东门就站住了，没跟进来。梧桐道两公里，一路上都是迎新帐篷。佳宜在 402 说的第一句话是“我叫于佳宜”——十八年来第一次，向三个陌生人从头介绍自己。后来她才知道，这一学期她要学的所有事，都是从这句话开始的。</p>
          </div>
          <div class="characters-hero__collage" aria-label="402 宿舍与 1 班的朋友们">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 402 · 南江</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">大学的第一课不是听课，是重新介绍自己。高中三年攒下的名次、熟人、走廊里的招呼，全都带不进东门。你站在一屋子陌生人里，只有名字、家乡和一句“我住 402”可以用。</p>
          <p>1 班四十个人，名字要认两周。陈屿把四十个人的名字、宿舍、生源地做成一张表；邵一舟三句话就能让一个板着脸的人笑；白露改稿从不替你重写，只在旁边问一句“这里你为什么这么写”。老朋友们没有走远，只是换了出场方式：四叶草一周一次群视频，寒假在老槐树下重聚。新朋友是每天一起吃饭的人，老朋友是隔着几百公里也能听出你声音闷的人——两种都得有，大学才立得住。</p>
        </section>

        <section class="profiles" aria-label="402 宿舍、1 班与校报的朋友们">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>上了大学，大人都退到了电话那头。妈妈寄腊肠，用报纸裹三层；爸爸在站台接过箱子，只说两个字“沉了”；奶奶不问成绩，只问“晚饭吃了吗”。身边的大人换了面孔：方老师办公室的门永远开着，包里常备创可贴和糖；商老师当了三十年记者，改作业不用分数，只在末尾写一句话；周教官二十一岁，走的那天没说话，敬了个礼就上车。郑老师还在高中，看见稿子见报，只回了三个字：看见了。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/school-gate.webp')}" alt="九月大学东门，梧桐道上支着一排迎新帐篷，新生拖着行李箱往里走，天是很高的初秋天蓝" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 新约</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>人民公园 · 老槐树</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草那张作业纸的第五代抄本：一年级写的原版，初一重抄，高一开学定下，高三修订，大一开学又添了一条——“各自把各自的日子过好”。纸换了四回，条数越改越少，可指头还是那几根：隔着屏幕，也要举一下。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/13">读《群视频》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>四面八方</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的城市</h2>
            <p>一片在南江的梧桐道，一片在省城的跑道，一片在北京的天桥，一片在 402 的窗台。课间十分钟再也跨不过两座城，可每片叶子带的那个词没变：佳宜还是那个找步点的人，苏晚负责把光等对，恒之记账，何棠递手。新朋友也有自己的词：邱天先开口，温以宁把颜色调准，陈屿把事情做完，邵一舟把话问出口，白露把一句改到对。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>换一个地方，把自己重新介绍一遍</h2>
            <p>从九月一日东门的梧桐道，写到一月十七日老槐树下的那根红绳。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
