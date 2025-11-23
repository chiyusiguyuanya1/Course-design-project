<template>
	<view class="user" :class="AppStyle">
		<view class="header" :style="[{height:CustomBar + 'px'}]">
			<view class="cu-bar bg-white" :style="{'height': CustomBar + 'px','padding-top':StatusBar + 'px'}">
				<view class="action" @tap="back">
					<text class="cuIcon-back"></text>
				</view>
				<view class="content text-bold" :style="[{top:StatusBar + 'px'}]">
					<block v-if="postType=='edit'">编辑</block><block v-else>机器人</block>管理
				</view>
				<!--  #ifdef H5 || APP-PLUS -->
				<block v-if="postType=='edit'">
				<view class="action" @tap="edit">
					<button class="cu-btn round bg-blue">创建</button>
				</view>
				</block>
				<block v-else>
				<view class="action" @tap="submit">
					<button class="cu-btn round bg-blue">保存</button>
				</view>
				</block>
				<!--  #endif -->
			</view>
		</view>
		<view :style="[{padding:NavBar + 'px 10px 0px 10px'}]"></view>
		<form>
			
			<view class="cu-form-group align-start">
				<view class="title">接口地址</view>
				<textarea v-model="url"  placeholder="输入接口地址"></textarea>
				</view>
			<view class="cu-form-group align-start">
				<view class="title">API KEY</view>
				<textarea v-model="Authorization"  placeholder="输入接口key"></textarea>
				</view>
				
				
					
			<view class="cu-form-group margin-top">
				<view class="title">model</view>
				<input placeholder="输入model" name="input" v-model="model"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">role</view>
				<input placeholder="输入role" name="input" v-model="system"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">机器人指令</view>
				<input placeholder="输入机器人指令" name="input" v-model="zhiling"  :adjust-position="false" :focus="false"></input>
			</view>
		<!-- 	<view class="cu-form-group margin-top">
				<view class="title">机器人提示</view>
				<view class="action goUserIndex">
					<button class="cu-btn isFollow" @tap="jiqirentishi(0)" v-if="tishi!=0">开启✔</button>
					<button class="cu-btn tishi" @tap="jiqirentishi(1)" v-else><text ></text>关闭✗</button>
				</view>
			</view> -->
			<view class="cu-form-group margin-top">
			    <view class="title">机器人提示</view>
			    <view class="action goUserIndex">
			        <button class="cu-btn isFollow" @tap="jiqirentishi(0)">开启✔</button>
			    </view>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">机器人头像</view>
				<input placeholder="输入机器人头像地址" name="input" v-model="touxiang"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">获取内容字段</view>
				<input placeholder="输入内容字段(根据gpt文档更换)" name="input" v-model="ziduan"  :adjust-position="false" :focus="false"></input>
			</view>
			
		</form>
		<!--加载遮罩-->
		<view class="loading" v-if="isLoading==0">
			<view class="loading-main">
				<image src="../../static/loading.gif"></image>
			</view>
		</view>
		<!--加载遮罩结束-->
		<view class="user-fogetxdd">
			<text @tap="gpt">gtp文档</text>
		</view>
	</view>
	
</template>

<script>
import { localStorage } from '../../js_sdk/mp-storage/mp-storage/index.js'
// #ifdef H5 || APP-PLUS 
import { pathToBase64, base64ToPath } from '../../js_sdk/mmmm-image-tools/index.js'
// #endif
export default {
	data() {
		return {
			StatusBar: this.StatusBar,
			CustomBar: this.CustomBar,
			NavBar:this.StatusBar +  this.CustomBar,
			AppStyle:this.$store.state.AppStyle,
			
			modalName:"",
			token:"",
			url:"",
			system:"",
			Authorization:"",
			model:"",
			zhiling:'',
			ziduan:'',
			touxiang:'',
			tishi:'',
			
			
			postType:'add',
			
			isLoading:1,
			
		}
	},
	onPullDownRefresh(){
		var that = this;
		
	},
	onShow(){
		var that = this;
		
		// #ifdef APP-PLUS
		plus.navigator.setStatusBarStyle("dark")
		// #endif
		
	},
	onLoad(res) {
		var that = this;
		// #ifdef APP-PLUS || MP
		that.NavBar = this.CustomBar;
		// #endif
		if(localStorage.getItem('token')){
			
			that.token = localStorage.getItem('token');
		}
		that.gonggaoxx()
	},
	methods: {
		total(days,price){
			var that = this;
			if(days!=""){
				var total = days * price;
				return total;
			}else{
				return 0;
			}
			
		},
		showModal(e) {
			this.modalName = e.currentTarget.dataset.target
		},
		hideModal(e) {
			this.modalName = null
		},
		RadioChange(e) {
			this.urltype = e.detail.value;
			this.modalName = null;
		},
		back(){
			uni.navigateBack({
				delta: 1
			});
		},
		isRealNum(val){
		　　if(val === "" || val ==null){
		        return false;
		　　}
		   if(!isNaN(val)){　　　　
		　　　 return true;
		　　}
		
		　else{
		　　　　return false;
		　　}
		},
		limit(value,num){
		  var that = this;
		  if(that.isRealNum(value)){
		    var newNum = value.toString();
		    if(newNum.indexOf(".")!=-1){
		      var arrbuy = newNum.split(".");
		      var val1 = arrbuy[0];
		      var val2 = arrbuy[1];
		      if(val2.length > num){
		        val2 = val2.slice(0, num);
		      }
		      newNum = Number(val1)+"."+val2;
		      value = newNum;
		    }
		  }else{
		    value = value.substr(0, value.length - 1);
		    if(that.isRealNum(value)){
		      value=value;
		    }else{
		      value="";
		    }
		
		  }
		  return value;
		},
		gonggaoxx(id){
			var that = this;
			var data = {
				"id":id,
			}
			
			that.$Net.request({
				url: that.$API.jiqirencx(),
				data:data,
				header:{
					'Content-Type':'application/x-www-form-urlencoded'
				},
				method: "get",
				dataType: 'json',
				success: function(res) {
					if(res.data.code==1){
						var groupInfo = res.data.data;
						that.url = groupInfo.url;
						that.system = groupInfo.system;
						that.Authorization = groupInfo.authorization;
						that.model = groupInfo.model;
						that.zhiling = groupInfo.zhiling;
						that.ziduan = groupInfo.ziduan;
						that.touxiang = groupInfo.touxiang;
						
					}
				},
				fail: function(res) {
				}
			});
		},
		submit(){
			var that = this;
			// if (that.name == ""||that.avatar == "") {
			// 	uni.showToast({
			// 		title:"请完成表单填写",
			// 		icon:'none',
			// 		duration: 1000,
			// 		position:'bottom',
			// 	});
			// 	return false
			// }
			var data = {
				'url':that.url,
				'system':that.system,
				'Authorization':that.Authorization,
				'model':that.model,
				'zhiling':that.zhiling,
				'ziduan':that.ziduan,
				'touxiang':that.touxiang,
				'wgtsj':that.wgtsj,
				"token":that.token,
			}
			uni.showLoading({
				title: "加载中"
			});
			that.$Net.request({
				
				url: that.$API.jiqiren(),
				data:that.$API.removeObjectEmptyKey(data),
				header:{
					'Content-Type':'application/x-www-form-urlencoded'
				},
				method: "get",
				dataType: 'json',
				success: function(res) {
					setTimeout(function () {
						uni.hideLoading();
					}, 1000);
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					})
					if(res.data.code==1){
						var timer = setTimeout(function() {
							that.back();
						}, 1000)
						
					}
				},
				fail: function(res) {
					setTimeout(function () {
						uni.hideLoading();
					}, 1000);
					uni.showToast({
						title: "网络开小差了哦",
						icon: 'none'
					})
					uni.stopPullDownRefresh()
				}
			})
		},
		submittt(){
			var that = this;
			var url = "https://oneapi.eunu.eu.org/v1/chat/completions";
			// var data = {
			// 	"id":'id',
			// }
			var xx = '我想学习';
			var model = '{"model": "gpt-3.5-turbo","messages": [{"role": "system","content": "你将作为一个研学论坛聊天室的管理员  论坛的名字叫做开元研学论坛 主要功能是为了激发大家的研学热情以及互相交流"},{"role": "user","content": "';
			var model1 = xx+'"}]}';
			that.$Net.request({
				url: url,
				data:model+model1,
				header:{
					'Content-Type':'application/json',
					'Authorization': 'Bearer sk-mKi1TqdiQZduG86b77Ef8216D2Db4723852a147dF04a1c24',
				},
				method: "post",
				dataType: 'json',
				success: function(res) {
					// if(res.data.code==1){
					// 	var groupInfo = res.data.data;
					// 	that.name = groupInfo.gonggao;
					// 	that.system = groupInfo.system;
					// 	that.Authorization = groupInfo.Authorization;
					// 	that.model = groupInfo.model;
					// 	that.zhiling = groupInfo.zhiling;
					// 	that.ziduan = groupInfo.ziduan;
					// 	that.wgtsj = groupInfo.wgtsj;
					// }
					that.cs = res.data.choices[0].message.content;
				},
				fail: function(res) {
				}
			});
		},
		// 机器人提示
		jiqirentishi(type){
			var that = this;
			var token = "";
			if(localStorage.getItem('userinfo')){
				var userInfo = JSON.parse(localStorage.getItem('userinfo'));
				token=userInfo.token;
			}else{
				uni.showToast({
					title: "请先登录",
					icon: 'none'
				})
				uni.navigateTo({
					url: '/pages/user/login'
				});
				return false;
			}
			var data = {
				token:token,
				tishi:type,
				type:type,
			}
			that.tishi = type;
			uni.showLoading({
				title: "加载中"
			});
			that.$Net.request({
				
				url: that.$API.jiqiren(),
				data:data,
				header:{
					'Content-Type':'application/x-www-form-urlencoded'
				},
				method: "get",
				dataType: 'json',
				success: function(res) {
					//console.log(JSON.stringify(res))
					setTimeout(function () {
						uni.hideLoading();
					}, 1000);
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					})
					
				},
				fail: function(res) {
					setTimeout(function () {
						uni.hideLoading();
					}, 1000);
					uni.showToast({
						title: "网络开小差了哦",
						icon: 'none'
					})
					uni.stopPullDownRefresh();
					that.getIsFollow(that.authorId);
				}
			})
		},
		gpt(){
			var that = this;
			var url = "https://platform.openai.com/docs/api-reference/chat/create?lang=curl";
			// #ifdef APP-PLUS
			plus.runtime.openURL(url) 
			// #endif
			// #ifdef H5
			window.open(url)
			// #endif
		}
		
		
		
	},
}
</script>

<style>
</style>
