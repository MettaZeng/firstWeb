import Vue from 'vue'
import {
    Message,
    MessageBox,
    Button,
    Loading,
    Calendar,
    DatePicker,
    Backtop,
    
} from 'element-ui';
Vue.prototype.$message=Message
Vue.prototype.$confirm=MessageBox
Vue.use(Button);
Vue.use(Loading)
Vue.use(Calendar)
Vue.use(DatePicker)
Vue.use(Backtop)

