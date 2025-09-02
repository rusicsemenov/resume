import './style.css';
import { gsapInit } from './gsap.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main class="content">

    <div class="info">

        <div class="name">
            <div class="name--first">Ruslan</div>
            <div class="name--surname">Semenov</div>
            <div class="name--job">frontend developer</div>
        </div>

        <i class="description">
            I can do anything, but I have what I didn't do before.
        </i>

        <img src="/photo.jpg" alt="Ruslan Semenov" loading="lazy">

        <a class="resume--link" href="https://vialan.com.ua/resume/">
            This resume on web
        </a>


    </div>

    <div class="addition">
        <div class="contacts">
            <h2>Contacts:</h2>
            <p>
                <a href="mailto:rusic@fastmail.com"><i
                        class="fa-solid fa-envelope"></i>rusic@fastmail.com</a><br/>
                <a href="tel:+380501713130"><i class="fa-solid fa-mobile-screen-button"></i>+380 501-713-130</a><br/>
                <a href="tel:+48479102877"><i class="fa-solid fa-mobile-screen-button"></i>+48 579-102-877</a><br/>
                <a href="https://vialan.com.ua" target="_blank"><i
                        class="fa-solid fa-globe"></i>vialan.com.ua</a><br/>
            </p>

            <h2>Social:</h2>
            <p>
                <a href="https://www.linkedin.com/in/rusicsemenov/" target="_blank"><i
                        class="fa-brands fa-linkedin"></i>LinkedIn</a><br/>
                <a href="https://ru.stackoverflow.com/users/182188/ruslan-semenov" target="_blank"><i
                        class="fa-brands fa-stack-overflow"></i>StackOverflow</a><br/>
                <a href="https://github.com/rusicsemenov" target="_blank"><i
                        class="fa-brands fa-github"></i>Github</a><br/>
            </p>

            <h2>Skills:</h2>
            <p>
                <i class="fa-brands fa-vuejs"></i> VueJs<br/>
                <i class="fa-brands fa-react"></i>ReactJs<br/>
                <i class="fa-brands fa-js"></i>JavaScript<br/>
                <i class="fa-brands fa-typescript" style="font-size: 10px">ts</i>TypeScript<br/>
                <i class="fa-brands fa-css3-alt"></i>CSS<br/>
                <i class="fa-brands fa-js"></i>WebGl + TheeJS<br/>
            </p>

            <p class="text--small">And also I have experience as fullstack developer with PHP, MySQL</p>

            <h2>Languages:</h2>
            <p>
                English (B2+)<br/>
                Ukrainian (native)<br/>
                Russian (native)<br/><br/>
            </p>

            <p class="description">
                I always interested in IT technologies and computers, so I studied a lot of literature about
                programming, etc. I have successful experience in Web programming, making different media projects, and
                programming.
            </p>
        </div>

        <div class="addition--experience">
            <h2>Experience:</h2>

            <div class="job">
                <h4>FrontEnd Developer (JS / VueJS / React / NextJs)</h4>
                <div class="company"><a href="https://expoplatform.com">ExpoPlatform</a> - Cambridge (UK)</div>
                <div class="dates">Dec 2019 - present time</div>

                <ul class="description">
                    <li>made admin panel on VueJS (Dec2019-May2020)</li>
                    <li>made the web application for webinar, based on AWS-SDK, adapted to Vue (May2020-
                        Dec2020)
                    </li>
                    <li>making admin panel on React JS (Dec2020-present time)</li>
                    <li>making a new application for clients on Next - React JS (Dec2020-present time)</li>
                </ul>

                <p>ps: From January 2021 as Lead Front End Team</p>
            </div>

            <div class="job">
                <h4>Owner</h4>
                <div class="company"><a href="https://vialan.com.ua">Commercial enterprises Semenov R.A</a> - Donetsk
                    (UA)
                </div>
                <div class="dates">December 1999 - December 2019</div>

                <ul class="description">
                    <li>network of computer clubs Vialan
                        <ol>
                            <li>employees employment and dismissal</li>
                            <li>tuning of software</li>
                            <li>developer of program software</li>
                        </ol>
                    </li>
                    <li>made web applications (VueJs, Nuxt, jQuery, Laravel etc)</li>
                    <li>public services o cafe</li>
                    <li>parking</li>
                    <li>leasing</li>
                    <li>building construction</li>
                </ul>

                <p>Most completed projects were closed to access.</p>
            </div>

            <div class="job">
                <h4>Deputy General Director</h4>
                <div class="company">LTD “SiR” - Donetsk
                    (UA)
                </div>
                <div class="dates">December 1999 - March 2009</div>

                <ul class="description">
                    <li>conduct accounting and reporting</li>
                    <li>solving global company problems</li>
                    <li>controlling the financial and economic activities of the enterprise</li>
                </ul>
            </div>

            <div class="job">
                <h4>Employment Specialist</h4>
                <div class="company"><a
                        href="https://en.wikipedia.org/wiki/Technical_Assistance_to_the_Commonwealth_of_Independent_States">EC
                    “Tacis EDUR 9802”</a> - Donetsk
                    (UA)
                </div>
                <div class="dates">September 1999 - June 2000</div>

                <ul class="description">
                    <li>employment of former miners and members of their families to the enterprises of the area</li>
                    <li>preparing documentation on employment (in the English language also)</li>
                    <li>represent the interests of the project in the enterprises of the city and area</li>
                </ul>
            </div>

        </div>

    </div>

</main>
`;

gsapInit();
