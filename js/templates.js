// function generateHtmlPopupTemplate(selectedProject) {
//     return /*html*/ `
//         <div class="popup-wrapper">
//             <div class="popup-left-container">
//                 <h2>${selectedProject.project_nr}</h2>
//                 <p class="project-name">${selectedProject.title}</p>
//                 <p class="project-about">${getTranslation("popup.about")}</p>
//                 <p class="project-description">${selectedProject.description[currentLanguage]}</p>
//                 <div class="tech-icons" id="tech-icons"></div>
//                 <div class="popup-button">
//                     <a target="_blank" href="${selectedProject.github}">
//                         <button>GitHub
//                             <svg width="18" height="18" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                 <mask id="mask0_6063_2668" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="23">
//                                 <rect width="23" height="23" fill="#D9D9D9"/>
//                                 </mask>
//                                 <g mask="url(#mask0_6063_2668)">
//                                 <path d="M15.5675 8.3989L6.68683 17.2798C6.48047 17.486 6.25023 17.5841 5.99611 17.5742C5.742 17.5643 5.51184 17.4563 5.30564 17.2501C5.09927 17.0437 4.99609 16.8085 4.99609 16.5445C4.99609 16.2805 5.09927 16.0453 5.30564 15.8389L14.1566 6.98799H6.78674C6.50802 6.98799 6.27267 6.89248 6.08069 6.70145C5.88854 6.51026 5.79247 6.27603 5.79247 5.99875C5.79247 5.72148 5.88854 5.48556 6.08069 5.29102C6.27267 5.09664 6.50802 4.99945 6.78674 4.99945H16.5617C16.8405 4.99945 17.0759 5.09544 17.268 5.28743C17.46 5.47958 17.556 5.71501 17.556 5.99372V15.7687C17.556 16.0474 17.4605 16.2829 17.2695 16.475C17.0783 16.667 16.844 16.763 16.5668 16.763C16.2895 16.763 16.0537 16.667 15.8593 16.475C15.6647 16.2829 15.5675 16.0474 15.5675 15.7687V8.3989Z" fill="#3DCFB6"/>
//                                 </g>
//                             </svg>
//                         </button>
//                     </a>
//                     <a target="_blank" href="${selectedProject.liveTest}">
//                         <button>LiveTest
//                             <svg width="18" height="18" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                 <mask id="mask0_6063_2668" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="23">
//                                 <rect width="23" height="23" fill="#D9D9D9"/>
//                                 </mask>
//                                 <g mask="url(#mask0_6063_2668)">
//                                 <path d="M15.5675 8.3989L6.68683 17.2798C6.48047 17.486 6.25023 17.5841 5.99611 17.5742C5.742 17.5643 5.51184 17.4563 5.30564 17.2501C5.09927 17.0437 4.99609 16.8085 4.99609 16.5445C4.99609 16.2805 5.09927 16.0453 5.30564 15.8389L14.1566 6.98799H6.78674C6.50802 6.98799 6.27267 6.89248 6.08069 6.70145C5.88854 6.51026 5.79247 6.27603 5.79247 5.99875C5.79247 5.72148 5.88854 5.48556 6.08069 5.29102C6.27267 5.09664 6.50802 4.99945 6.78674 4.99945H16.5617C16.8405 4.99945 17.0759 5.09544 17.268 5.28743C17.46 5.47958 17.556 5.71501 17.556 5.99372V15.7687C17.556 16.0474 17.4605 16.2829 17.2695 16.475C17.0783 16.667 16.844 16.763 16.5668 16.763C16.2895 16.763 16.0537 16.667 15.8593 16.475C15.6647 16.2829 15.5675 16.0474 15.5675 15.7687V8.3989Z" fill="#3DCFB6"/>
//                                 </g>
//                             </svg>
//                         </button>
//                     </a>
//                 </div>

//             </div>

//             <div class="popup-right-container">
//                 <div class="close-popup" onclick="closePopup()">
//                     <img class="close-button-small" src="./assets/icons/close_small.svg" alt="close icon">
//                     <img class="close-button-big" src="./assets/icons/close_big.svg" alt="close icon">
//                 </div>
//                 <img src="${selectedProject.image}" alt="project image">
//                 <div class="next-project" onclick="nextProject()">
//                     <p>${getTranslation("popup.nextProject")}</p>
//                     <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
//                         <mask id="mask0_3296_3475" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
//                         <rect width="32" height="32" fill="#D9D9D9"/>
//                         </mask>
//                         <g mask="url(#mask0_3296_3475)">
//                         <path d="M22.7715 16.6667H7.33317C7.14339 16.6667 6.98484 16.603 6.8575 16.4757C6.73017 16.3484 6.6665 16.1898 6.6665 16C6.6665 15.8102 6.73017 15.6517 6.8575 15.5244C6.98484 15.397 7.14339 15.3334 7.33317 15.3334H22.7715L15.5205 8.08202C15.3905 7.95225 15.3225 7.79925 15.3165 7.62302C15.3105 7.44702 15.3811 7.28547 15.5282 7.13836C15.6751 6.99658 15.8323 6.92436 15.9998 6.92169C16.1674 6.91925 16.3246 6.99147 16.4715 7.13836L24.5792 15.246C24.6956 15.3625 24.7773 15.4814 24.8242 15.6027C24.8713 15.724 24.8948 15.8565 24.8948 16C24.8948 16.1436 24.8713 16.276 24.8242 16.3974C24.7773 16.5187 24.6956 16.6376 24.5792 16.754L16.4715 24.8617C16.3468 24.9864 16.1952 25.053 16.0165 25.0617C15.8378 25.0701 15.6751 25.0035 15.5282 24.8617C15.3811 24.7146 15.3075 24.556 15.3075 24.386C15.3075 24.2158 15.3811 24.0572 15.5282 23.9104L22.7715 16.6667Z" fill="#3DCFB6"/>
//                         </g>
//                     </svg>
//                 </div>
//             </div>

//         </div>
//     `
// }



function generateHtmlPopupTemplate(selectedProject) {
    return /*html*/ `
        <div class="popup-wrapper">
            <div class="popup-scroll-area">
                <div class="content-section">
                    <div class="popup-left-container">
                        <h2>${selectedProject.project_nr}</h2>
                        <p class="project-name">${selectedProject.title}</p>
                        <p class="project-about">${getTranslation("popup.about")}</p>
                        <p class="project-description">${selectedProject.description[currentLanguage]}</p>
                        <div class="tech-icons" id="tech-icons"></div>                   
                    </div>

                    <div class="popup-right-container">
                        <div class="close-popup" onclick="closePopup()">
                            <img class="close-button-small" src="./assets/icons/close_small.svg" alt="close icon">
                            <img class="close-button-big" src="./assets/icons/close_big.svg" alt="close icon">
                        </div>
                        <img src="${selectedProject.image}" alt="project image">                  
                    </div>

                </div>

                <div class="popup-footer">
                    <div>
                        <div class="popup-button">
                            <a target="_blank" href="${selectedProject.github}">
                                <button>GitHub
                                    <svg width="18" height="18" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <mask id="mask0_6063_2668" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="23">
                                        <rect width="23" height="23" fill="#D9D9D9"/>
                                        </mask>
                                        <g mask="url(#mask0_6063_2668)">
                                        <path d="M15.5675 8.3989L6.68683 17.2798C6.48047 17.486 6.25023 17.5841 5.99611 17.5742C5.742 17.5643 5.51184 17.4563 5.30564 17.2501C5.09927 17.0437 4.99609 16.8085 4.99609 16.5445C4.99609 16.2805 5.09927 16.0453 5.30564 15.8389L14.1566 6.98799H6.78674C6.50802 6.98799 6.27267 6.89248 6.08069 6.70145C5.88854 6.51026 5.79247 6.27603 5.79247 5.99875C5.79247 5.72148 5.88854 5.48556 6.08069 5.29102C6.27267 5.09664 6.50802 4.99945 6.78674 4.99945H16.5617C16.8405 4.99945 17.0759 5.09544 17.268 5.28743C17.46 5.47958 17.556 5.71501 17.556 5.99372V15.7687C17.556 16.0474 17.4605 16.2829 17.2695 16.475C17.0783 16.667 16.844 16.763 16.5668 16.763C16.2895 16.763 16.0537 16.667 15.8593 16.475C15.6647 16.2829 15.5675 16.0474 15.5675 15.7687V8.3989Z" fill="#3DCFB6"/>
                                        </g>
                                    </svg>
                                </button>
                            </a>
                            <a target="_blank" href="${selectedProject.liveTest}">
                                <button>LiveTest
                                    <svg width="18" height="18" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <mask id="mask0_6063_2668" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="23" height="23">
                                        <rect width="23" height="23" fill="#D9D9D9"/>
                                        </mask>
                                        <g mask="url(#mask0_6063_2668)">
                                        <path d="M15.5675 8.3989L6.68683 17.2798C6.48047 17.486 6.25023 17.5841 5.99611 17.5742C5.742 17.5643 5.51184 17.4563 5.30564 17.2501C5.09927 17.0437 4.99609 16.8085 4.99609 16.5445C4.99609 16.2805 5.09927 16.0453 5.30564 15.8389L14.1566 6.98799H6.78674C6.50802 6.98799 6.27267 6.89248 6.08069 6.70145C5.88854 6.51026 5.79247 6.27603 5.79247 5.99875C5.79247 5.72148 5.88854 5.48556 6.08069 5.29102C6.27267 5.09664 6.50802 4.99945 6.78674 4.99945H16.5617C16.8405 4.99945 17.0759 5.09544 17.268 5.28743C17.46 5.47958 17.556 5.71501 17.556 5.99372V15.7687C17.556 16.0474 17.4605 16.2829 17.2695 16.475C17.0783 16.667 16.844 16.763 16.5668 16.763C16.2895 16.763 16.0537 16.667 15.8593 16.475C15.6647 16.2829 15.5675 16.0474 15.5675 15.7687V8.3989Z" fill="#3DCFB6"/>
                                        </g>
                                    </svg>
                                </button>
                            </a>
                        </div>
                    </div>

                    <div class="next-project" onclick="nextProject()">
                        <p>${getTranslation("popup.nextProject")}</p>
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <mask id="mask0_3296_3475" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
                            <rect width="32" height="32" fill="#D9D9D9"/>
                            </mask>
                            <g mask="url(#mask0_3296_3475)">
                            <path d="M22.7715 16.6667H7.33317C7.14339 16.6667 6.98484 16.603 6.8575 16.4757C6.73017 16.3484 6.6665 16.1898 6.6665 16C6.6665 15.8102 6.73017 15.6517 6.8575 15.5244C6.98484 15.397 7.14339 15.3334 7.33317 15.3334H22.7715L15.5205 8.08202C15.3905 7.95225 15.3225 7.79925 15.3165 7.62302C15.3105 7.44702 15.3811 7.28547 15.5282 7.13836C15.6751 6.99658 15.8323 6.92436 15.9998 6.92169C16.1674 6.91925 16.3246 6.99147 16.4715 7.13836L24.5792 15.246C24.6956 15.3625 24.7773 15.4814 24.8242 15.6027C24.8713 15.724 24.8948 15.8565 24.8948 16C24.8948 16.1436 24.8713 16.276 24.8242 16.3974C24.7773 16.5187 24.6956 16.6376 24.5792 16.754L16.4715 24.8617C16.3468 24.9864 16.1952 25.053 16.0165 25.0617C15.8378 25.0701 15.6751 25.0035 15.5282 24.8617C15.3811 24.7146 15.3075 24.556 15.3075 24.386C15.3075 24.2158 15.3811 24.0572 15.5282 23.9104L22.7715 16.6667Z" fill="#3DCFB6"/>
                            </g>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    `
}


function generateHtmlFeedbackTemplate(feedback) {
    return /*html*/`
        <div class="single-card">
            <p>${feedback.feedback[currentLanguage]}</p>
            <div class="footer-card">
                <div class="footer-line"></div>
                <p>${feedback.name} - ${feedback.relation[currentLanguage]}</p>
            </div>
            <svg class="quote" width="76" height="64" viewBox="0 0 90 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M64.9662 64C60.8438 64 57.1852 62.9179 53.9903 60.7536C50.7955 58.5894 48.2705 55.6522 46.4155 51.942C44.5604 48.2319 43.6329 44.1095 43.6329 39.5749C43.6329 32.1546 46.0548 24.8889 50.8986 17.7778C55.8454 10.5636 62.8019 4.63769 71.7681 0L89.0821 9.27537C83.2077 12.161 78.2093 15.5105 74.087 19.3237C70.0676 23.1369 67.3366 27.62 65.8937 32.7729C70.7375 33.1852 74.6538 34.6796 77.6425 37.256C80.7343 39.7295 82.2802 43.182 82.2802 47.6135C82.2802 52.0451 80.6828 55.9098 77.4879 59.2077C74.3961 62.4026 70.2222 64 64.9662 64ZM21.3333 64C17.2109 64 13.5523 62.9179 10.3575 60.7536C7.16264 58.5894 4.63768 55.6522 2.78261 51.942C0.927537 48.2319 0 44.1095 0 39.5749C0 32.1546 2.4219 24.8889 7.2657 17.7778C12.2126 10.5636 19.1691 4.63769 28.1353 0L45.4493 9.27537C39.5749 12.161 34.5765 15.5105 30.4541 19.3237C26.4348 23.1369 23.7037 27.62 22.2609 32.7729C27.1047 33.1852 31.0209 34.6796 34.0097 37.256C37.1015 39.7295 38.6473 43.182 38.6473 47.6135C38.6473 52.0451 37.0499 55.9098 33.8551 59.2077C30.7633 62.4026 26.5894 64 21.3333 64Z" fill="white"/>
            </svg>
        </div>
                
        `
}


function renderHeader() {
    return /*html*/`
        <header>
            <div class="desktop-header">
                <div class="header-left-container">
                    <div class="switch-language">
                        <div class="lang-btn-left active-language" onclick="changeLanguage('en')">
                            <p>EN</p>
                        </div>
                        <div class="lang-btn-right inactive-language" onclick="changeLanguage('de')">
                            <p>DE</p>
                        </div>
                    </div>
                    <div class="nav-item">
                        <a data-section="about-me" data-i18n="nav.about">About me</a>
                        <p>·</p>
                    </div>
                    <div class="nav-item">
                        <a data-section="skills">Skills</a>
                        <p>·</p>
                    </div>
                    <div class="nav-item">
                        <a data-section="projects" data-i18n="nav.projects">Projects</a>
                        <p>·</p>
                    </div>
                </div>
                <a class="logo" data-section="above-the-fold">
                    <svg viewBox="0 0 1099 619" xmlns="http://www.w3.org/2000/svg">
                        <path class="mn-logo-path" fill-rule="evenodd"
                            d="M 1016.0,618.5 L 437.0,27.5 L 419.0,13.5 L 400.5,4.0 L 568.0,2.5 L 944.0,392.5 L 944.5,80.0 L 937.5,56.0 L 926.5,38.0 L 910.0,22.5 L 874.5,3.0 L 905.0,0.5 L 1099.0,2.5 L 1066.0,16.5 L 1047.0,28.5 L 1027.5,52.0 L 1017.5,81.0 L 1016.0,618.5 Z M 225.0,602.5 L 11.5,601.0 L 33.0,591.5 L 56.5,573.0 L 71.5,552.0 L 80.5,525.0 L 81.5,89.0 L 76.5,66.0 L 63.5,42.0 L 35.0,17.5 L 4.0,3.5 L 171.0,3.5 L 556.5,401.0 L 556.5,451.0 L 570.0,449.5 L 595.0,438.5 L 611.0,427.5 L 634.5,401.0 L 642.5,385.0 L 648.5,361.0 L 646.5,328.0 L 638.5,308.0 L 624.5,288.0 L 557.0,223.5 L 556.0,365.5 L 479.5,289.0 L 480.0,106.5 L 962.5,600.0 L 788.0,601.5 L 819.0,585.5 L 842.5,564.0 L 854.5,542.0 L 857.5,527.0 L 855.5,512.0 L 734.0,386.5 L 694.0,423.5 L 655.0,445.5 L 609.0,459.5 L 557.0,463.5 L 555.0,542.5 L 158.0,130.5 L 158.5,519.0 L 164.5,542.0 L 177.5,564.0 L 202.0,586.5 L 234.5,601.0 L 225.0,602.5 Z" />
                    </svg>
                    <p>Michael<br>Navarro</p>
                </a>
            </div>

            <div class="mobile-header d-none">
                <a class="logo" data-section="above-the-fold">
                    <svg viewBox="0 0 1099 619" xmlns="http://www.w3.org/2000/svg">
                        <path class="mn-logo-path" fill-rule="evenodd"
                            d="M 1016.0,618.5 L 437.0,27.5 L 419.0,13.5 L 400.5,4.0 L 568.0,2.5 L 944.0,392.5 L 944.5,80.0 L 937.5,56.0 L 926.5,38.0 L 910.0,22.5 L 874.5,3.0 L 905.0,0.5 L 1099.0,2.5 L 1066.0,16.5 L 1047.0,28.5 L 1027.5,52.0 L 1017.5,81.0 L 1016.0,618.5 Z M 225.0,602.5 L 11.5,601.0 L 33.0,591.5 L 56.5,573.0 L 71.5,552.0 L 80.5,525.0 L 81.5,89.0 L 76.5,66.0 L 63.5,42.0 L 35.0,17.5 L 4.0,3.5 L 171.0,3.5 L 556.5,401.0 L 556.5,451.0 L 570.0,449.5 L 595.0,438.5 L 611.0,427.5 L 634.5,401.0 L 642.5,385.0 L 648.5,361.0 L 646.5,328.0 L 638.5,308.0 L 624.5,288.0 L 557.0,223.5 L 556.0,365.5 L 479.5,289.0 L 480.0,106.5 L 962.5,600.0 L 788.0,601.5 L 819.0,585.5 L 842.5,564.0 L 854.5,542.0 L 857.5,527.0 L 855.5,512.0 L 734.0,386.5 L 694.0,423.5 L 655.0,445.5 L 609.0,459.5 L 557.0,463.5 L 555.0,542.5 L 158.0,130.5 L 158.5,519.0 L 164.5,542.0 L 177.5,564.0 L 202.0,586.5 L 234.5,601.0 L 225.0,602.5 Z" />
                    </svg>
                </a>
                <svg class="burger-menu-icon" width="32" height="22" viewBox="0 0 32 22" fill="none" xmlns="http://www.w3.org/2000/svg" onclick="openBurgerMenu()">
                     <path d="M0.769 21.077C0.551334 21.077 0.368667 21.0022 0.221 20.8525C0.0736666 20.7032 0 20.518 0 20.297C0 20.076 0.0736666 19.8943 0.221 19.752C0.368667 19.6097 0.551334 19.5385 0.769 19.5385H31.231C31.4487 19.5385 31.6313 19.6133 31.779 19.763C31.9263 19.9123 32 20.0975 32 20.3185C32 20.5395 31.9263 20.7212 31.779 20.8635C31.6313 21.0058 31.4487 21.077 31.231 21.077H0.769ZM0.769 11.3075C0.551334 11.3075 0.368667 11.2328 0.221 11.0835C0.0736666 10.9338 0 10.7485 0 10.5275C0 10.3065 0.0736666 10.1248 0.221 9.9825C0.368667 9.8405 0.551334 9.7695 0.769 9.7695H31.231C31.4487 9.7695 31.6313 9.84417 31.779 9.9935C31.9263 10.1432 32 10.3285 32 10.5495C32 10.7705 31.9263 10.9522 31.779 11.0945C31.6313 11.2365 31.4487 11.3075 31.231 11.3075H0.769ZM0.769 1.5385C0.551334 1.5385 0.368667 1.46367 0.221 1.314C0.0736666 1.16467 0 0.979502 0 0.758502C0 0.537502 0.0736666 0.355834 0.221 0.213501C0.368667 0.0711676 0.551334 0 0.769 0H31.231C31.4487 0 31.6313 0.0748329 31.779 0.2245C31.9263 0.373833 32 0.559002 32 0.780002C32 1.001 31.9263 1.18267 31.779 1.325C31.6313 1.46733 31.4487 1.5385 31.231 1.5385H0.769Z" fill="white"/>
                </svg>
            </div>
            <div class="mobile-burger-menu-overlay" onclick="closeBurgerMenuOnOverlay(event)">
                <nav class="mobile-burger-menu">
                    <a href="#about-me" onclick="closeBurgerMenu()" data-i18n="nav.about">About me</a>
                    <a href="#skills" onclick="closeBurgerMenu()">Skills</a>
                    <a href="#projects" onclick="closeBurgerMenu()" data-i18n="nav.projects">Projekte</a>
                    <div class="switch-language">
                        <div class="lang-btn-left active-language" onclick="changeLanguage('en')">
                            <p>EN</p>
                        </div>
                        <div class="lang-btn-right inactive-language" onclick="changeLanguage('de')">
                            <p>DE</p>
                        </div>
                    </div>
                </nav>
            </div>

        </header>
    `;
}


function renderFooter() {
    return /*html*/`
        <footer class="footer-container">
            <div class="footer-left">
                <a class="logo" data-section="above-the-fold">
                    <svg viewBox="0 0 1099 619" xmlns="http://www.w3.org/2000/svg">
                        <path class="mn-logo-path" fill-rule="evenodd"
                            d="M 1016.0,618.5 L 437.0,27.5 L 419.0,13.5 L 400.5,4.0 L 568.0,2.5 L 944.0,392.5 L 944.5,80.0 L 937.5,56.0 L 926.5,38.0 L 910.0,22.5 L 874.5,3.0 L 905.0,0.5 L 1099.0,2.5 L 1066.0,16.5 L 1047.0,28.5 L 1027.5,52.0 L 1017.5,81.0 L 1016.0,618.5 Z M 225.0,602.5 L 11.5,601.0 L 33.0,591.5 L 56.5,573.0 L 71.5,552.0 L 80.5,525.0 L 81.5,89.0 L 76.5,66.0 L 63.5,42.0 L 35.0,17.5 L 4.0,3.5 L 171.0,3.5 L 556.5,401.0 L 556.5,451.0 L 570.0,449.5 L 595.0,438.5 L 611.0,427.5 L 634.5,401.0 L 642.5,385.0 L 648.5,361.0 L 646.5,328.0 L 638.5,308.0 L 624.5,288.0 L 557.0,223.5 L 556.0,365.5 L 479.5,289.0 L 480.0,106.5 L 962.5,600.0 L 788.0,601.5 L 819.0,585.5 L 842.5,564.0 L 854.5,542.0 L 857.5,527.0 L 855.5,512.0 L 734.0,386.5 L 694.0,423.5 L 655.0,445.5 L 609.0,459.5 L 557.0,463.5 L 555.0,542.5 L 158.0,130.5 L 158.5,519.0 L 164.5,542.0 L 177.5,564.0 L 202.0,586.5 L 234.5,601.0 L 225.0,602.5 Z" />
                    </svg>
                    <p>Michael<br>Navarro</p>
                </a>
                <div>
                    <p data-i18n="footer.position">Web Developer</p>
                    <p data-i18n="footer.location">Munich Germany</p>
                </div>
            </div>
            <p style="color: #3dcfb6; font-family: 'Fira Code';"> © Michael Navarro 2026 </p>
            <div class="footer-right">
                <ul>
                    <li>
                        <a target="_blank" href="#">Github</a>
                    </li>
                    <li>
                        <a target="_blank" href="#">LinkedIn</a>
                    </li>
                    <li>
                        <a target="_blank" href="#">Email</a>
                    </li>
                    <li>
                        <a href="./imprint.html" data-i18n="footer.impressum">Legal Notice</a>
                    </li>
                </ul>
            </div>
        </footer>
    `;
}


