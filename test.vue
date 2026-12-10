    <template v-for="(item, index) in detailData.changeLogs">
      <div :key="index" style="display: flex; border: 1px solid #e4e7ed; border-top: none; border-right: none;">
        <div class="information-title">{{ index + 1 }}</div>

        <div class="information-records">
          <div class="information-records-item">
            <template v-if="item.status === 'LOCAL_SIGN'">
              <p class="information-records-item_block block-first border-bottom_none">
                <span class="information-records-item_block-title">签到时间</span>
                <span class="information-records-item_block-content">{{ item.signTime }}</span>
              </p>

              <p class="information-records-item_block block-last border-bottom_none">
                <span class="information-records-item_block-title">签到状态</span>
                <span class="information-records-item_block-content">{{ item.signStatus }}</span>
              </p>
            </template>

            <template v-if="item.changerType === '5'">
              <p class="information-records-item_block block-first border-bottom_none">
                <span class="information-records-item_block-title">预约时间</span>
                <span class="information-records-item_block-content">{{ item.beforeTime }}</span>
              </p>

              <p class="information-records-item_block block-last border-bottom_none">
                <span class="information-records-item_block-title">调整时间</span>
                <span class="information-records-item_block-content">{{ item.afterTime }}</span>
              </p>
            </template>

            <template v-if="item.operateAccount && item.operateName">
              <p class="information-records-item_block block-first border-bottom_none">
                <template v-if="item.status !== 'CANCELED'">
                  <span class="information-records-item_block-title">审核人员账号</span>
                </template>

                <template v-else>
                  <span class="information-records-item_block-title">取消人账号</span>
                </template>

                <span class="information-records-item_block-content">{{ item.operateAccount }}</span>
              </p>

              <p class="information-records-item_block block-last border-bottom_none">
                <template v-if="item.status !== 'CANCELED'">
                  <span class="information-records-item_block-title">审核人姓名</span>
                </template>

                <template v-else>
                  <span class="information-records-item_block-title">取消人姓名</span>
                </template>

                <span class="information-records-item_block-content">{{ item.operateName }}</span>
              </p>
            </template>

            <template v-if="item.meetingCalls">
              <template v-for="(val, keys) in item.meetingCalls">
                <p class="information-records-item_block block-first" :key="`beforeTime-${keys}`">
                  <span class="information-records-item_block-title">通话时间</span>
                  <span class="information-records-item_block-content">{{ item.beforeTime }}</span>
                </p>

                <p class="information-records-item_block block-last" :key="`afterTime-${keys}`">
                  <span class="information-records-item_block-title">通话时长</span>
                  <span class="information-records-item_block-content">{{ item.afterTime }}</span>
                </p>
              </template>
            </template>
          </div>

          <div class="information-records-item">
            <p class="information-records-item_block block-first border-bottom_none">
              <span class="information-records-item_block-title">审核人员账号</span>
              <span class="information-records-item_block-content">{{ item.createUser }}</span>
            </p>

            <p class="information-records-item_block block-last border-bottom_none">
              <span class="information-records-item_block-title">审核人姓名</span>
              <span class="information-records-item_block-content el-border-right_none">{{ item.createName }}</span>
            </p>
          </div>
        </div>
      </div>
    </template>