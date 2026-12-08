document.addEventListener("DOMContentLoaded", () => {
    // 自動顯示今日日期與星期
    const today = document.getElementById("todayDate");
    if (today) {
        const now = new Date();
        const weeks = ["日", "一", "二", "三", "四", "五", "六"];
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        const w = weeks[now.getDay()];
        today.textContent = `${m}/${d}(${w})`;
    }

    // 體重紀錄-表格新增一列
    const mytbody = document.getElementById('add-tbody');
    const myrow = document.getElementById('add-row');
    const weightForm = document.getElementById('weight-form');
    const modalEl = document.getElementById('weightModal');

    if (weightForm && mytbody && myrow) {
        const inputDate = document.getElementById('input-date');
        const inputW1 = document.getElementById('input-w1');
        const inputW2 = document.getElementById('input-w2');
        const inputW3 = document.getElementById('input-w3');

        const formatWeight = (value) => {
            const trimmed = value.trim();
            if (!trimmed) return '';
            return trimmed.toLowerCase().endsWith('kg') ? trimmed : `${trimmed}kg`;
        };

        weightForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const date = inputDate.value.trim();
            if (!date) return;

            const w1 = formatWeight(inputW1.value);
            const w2 = formatWeight(inputW2.value);
            const w3 = formatWeight(inputW3.value);

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <th scope="row" class="table-warning">${date}</th>
                <td>${w1}</td>
                <td>${w2}</td>
                <td>${w3}</td>
            `;

            mytbody.insertBefore(tr, myrow);

            weightForm.reset();
            if (modalEl) {
                bootstrap.Modal.getOrCreateInstance(modalEl).hide();
            }
        });
    }

    // 日常照護-新增照護事項
    const addTaskForm = document.getElementById('addTaskForm');
    const taskList = document.getElementById('taskList');
    if (addTaskForm && taskList) {
        addTaskForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const cat = document.getElementById('taskCat').value.trim();
            const content = document.getElementById('taskContent').value.trim();
            const id = 'task_' + Date.now();

            const li = document.createElement('li');
            li.className = 'list-group-item px-0 d-flex align-items-center justify-content-between';
            li.innerHTML = `
                <div class="d-flex align-items-center">
                    <input class="form-check-input me-2" type="checkbox" id="${id}">
                    <label class="form-check-label" for="${id}">${cat} · ${content}</label>
                </div>
            `;
            taskList.appendChild(li);

            this.reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addTaskModal')).hide();
        });
    }

    // 日常照護-新增餵食紀錄
    const addFeedForm = document.getElementById('addFeedForm');
    const feedList = document.getElementById('feedList');
    if (addFeedForm && feedList) {
        addFeedForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const cat = document.getElementById('feedCat').value.trim();
            const food = document.getElementById('feedFood').value.trim();
            const amount = document.getElementById('feedAmount').value.trim();

            const li = document.createElement('li');
            li.className = 'list-group-item px-0 d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    <span class="fw-semibold">${cat}</span> · ${food}
                    ${amount ? `<span class="text-muted">(${amount})</span>` : ''}
                </div>
            `;
            feedList.appendChild(li);

            this.reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addFeedModal')).hide();
        });
    }

    // 日常照護-新增清潔紀錄
    const addCleanForm = document.getElementById('addCleanForm');
    const cleanList = document.getElementById('cleanList');
    if (addCleanForm && cleanList) {
        addCleanForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const title = document.getElementById('cleanTitle').value.trim();
            const note = document.getElementById('cleanNote').value.trim();

            const li = document.createElement('li');
            li.className = 'list-group-item px-0 d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    <div class="fw-semibold">${title}</div>
                    ${note ? `<div class="text-muted">${note}</div>` : ''}
                </div>
            `;
            cleanList.appendChild(li);

            this.reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addCleanModal')).hide();
        });
    }
});

// 側邊欄亮起
document.addEventListener("DOMContentLoaded", () => {
    // 1. 取得目前網址的最後一段檔名，並解碼中文（例如 "日常照護.html"）
    const rawFileName = window.location.pathname.split("/").pop() || "首頁.html";
    const currentPage = decodeURIComponent(rawFileName);

    // 2. 取得 #sidebarLinks 底下所有的 .nav-link
    const navLinks = document.querySelectorAll("#sidebarLinks .nav-link");

    navLinks.forEach(link => {
        const hrefValue = link.getAttribute("href");
        if (!hrefValue) return;

        const linkPage = decodeURIComponent(hrefValue.split("/").pop());

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
});

// 健康管理-新增近期健康紀錄+刪除
const phyRecordForm = document.getElementById('phyyRecordForm');
const healthRecordList = document.getElementById('healthRecordList'); // 對應近期健康紀錄的 <ul>
const addPhyyModalEl = document.getElementById('addPhyyModal');

// 健康管理 - 新增疫苗紀錄 + 刪除
const vaccineRecordForm = document.getElementById('vaccineRecordForm');
const vaccineRecordList = document.getElementById('vaccineRecordList');
const addVaccineModalEl = document.getElementById('addVaccineModal');

// 取得今天日期，格式為 YYYY/MM/DD
function getTodayFormatted() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}/${month}/${day}`;
}

// 共用：建立包含「右側日期 + 刪除按鈕」的 <li>
function createRecordItem({ title, subtitle = '', date, deleteTitle = '刪除紀錄' }) {
    const li = document.createElement('li');
    li.className = 'list-group-item px-0 d-flex justify-content-between align-items-start';

    // 左側文字容器
    const contentDiv = document.createElement('div');

    const titleDiv = document.createElement('div');
    titleDiv.className = 'fw-semibold';
    titleDiv.textContent = title;
    contentDiv.appendChild(titleDiv);

    if (subtitle) {
        const detailDiv = document.createElement('div');
        detailDiv.className = 'text-muted';
        detailDiv.textContent = subtitle;
        contentDiv.appendChild(detailDiv);
    }

    // 右側容器：日期 + 刪除按鈕
    const rightDiv = document.createElement('div');
    rightDiv.className = 'd-flex align-items-center gap-2 ms-2';

    const dateSpan = document.createElement('span');
    dateSpan.className = 'text-muted text-nowrap';
    dateSpan.textContent = date;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-sm btn-outline-danger py-0 px-1 btn-delete-record';
    deleteBtn.title = deleteTitle;

    const trashIcon = document.createElement('i');
    trashIcon.className = 'bi bi-trash';
    deleteBtn.appendChild(trashIcon);

    rightDiv.appendChild(dateSpan);
    rightDiv.appendChild(deleteBtn);

    li.appendChild(contentDiv);
    li.appendChild(rightDiv);

    return li;
}

// 共用：事件委派刪除功能（含確認視窗）
function attachDeleteHandler(listEl, fallbackLabel) {
    if (!listEl) return;

    listEl.addEventListener('click', function (event) {
        const deleteBtn = event.target.closest('.btn-delete-record');
        if (!deleteBtn) return;

        // 找到該按鈕所屬的那一整筆 <li> 並移除
        const listItem = deleteBtn.closest('li');
        if (!listItem) return;

        // 抓取這筆紀錄的第一行標題，讓確認視窗更清楚
        const recordTitle = listItem.querySelector('.fw-semibold')?.textContent.trim() || '這筆健康紀錄';

        const confirmed = window.confirm(`確定要刪除「${recordTitle}」嗎？刪除後無法復原。`);
        if (!confirmed) return;

        listItem.remove();
    });
}
// 啟用兩個列表的刪除功能
attachDeleteHandler(healthRecordList, '這筆健康紀錄');
attachDeleteHandler(vaccineRecordList, '這筆疫苗紀錄');


// 監聽：新增近期健康紀錄
if (phyRecordForm && healthRecordList) {
    phyRecordForm.addEventListener('submit', function (event) {
        event.preventDefault();// 阻止表單送出後重新整理頁面

        const catName = document.getElementById('phyyCat').value.trim();
        const titleText = document.getElementById('phyyTitle').value.trim();
        const detailText = document.getElementById('phyyDetail').value.trim();
        const dateText = getTodayFormatted();

        if (!catName || !titleText) return;

        // 建立 <li> 元素
        const li = createRecordItem({
            title: `${catName} · ${titleText}`,
            subtitle: detailText,
            date: dateText,
            deleteTitle: '刪除健康紀錄'
        });

        // 新增到列表最上方（若想排在最後面可改用 appendChild）
        healthRecordList.prepend(li);

        // 重置表單並關閉 Modal
        phyRecordForm.reset();
        const modalInstance = bootstrap.Modal.getOrCreateInstance(addPhyyModalEl);
        modalInstance.hide();
    });
}

// 健康管理-新增疫苗紀錄
if (vaccineRecordForm && vaccineRecordList) {
    vaccineRecordForm.addEventListener('submit', function (event) {
        event.preventDefault();// 阻止表單送出後重新整理頁面

        const catInput = document.getElementById('vaccineCat');
        const detailInput = document.getElementById('vaccineDetail');

        const catName = catInput.value.trim();
        const vaccineType = detailInput.value.trim();
        const dateText = getTodayFormatted();

        if (!catName || !vaccineType) return;

        // 建立 <li> 元素
        const li = createRecordItem({
            title: `${catName} · ${vaccineType}`,
            date: dateText,
            deleteTitle: '刪除疫苗紀錄'
        });

        // 新增到列表最上方（若想排在最後面可改用 appendChild）
        vaccineRecordList.prepend(li);

        // 重置表單並關閉 Modal
        vaccineRecordForm.reset();
        const modalInstance = bootstrap.Modal.getOrCreateInstance(addVaccineModalEl);
        modalInstance.hide();
    });
}