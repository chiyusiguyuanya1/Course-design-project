<template>
	<view :class="AppStyle">
		<view class="header" :style="[{height:CustomBar + 'px'}]">
			<view class="cu-bar bg-white" :style="{'height': CustomBar + 'px','padding-top':StatusBar + 'px'}">
				<view class="action" @tap="toSearch">
					<text class="cuIcon-search"></text>
				</view>
				<view class="content text-bold" :style="[{top:StatusBar + 'px'}]">
					发现
				</view>
				<!--  #ifdef H5 || APP-PLUS -->
				<view class="action header-btn">
					
					<text class="cuIcon-notice" @tap="toLink('/pages/user/inbox')">
						<text class="noticeSum bg-red" v-if="noticeSum>0">{{noticeSum}}</text>
					</text>
				</view>
				<!--  #endif -->
			</view>
			
					</view>
					<view :style="[{padding:NavBar + 'px 10px 0px 10px'}]"></view>
					<view class="data-box">
						<view class="cu-bar bg-white">
							<view class="action data-box-title">
								<text class="cuIcon-titles text-rule"></text> 常用功能
							</view>
							<view class="action more">
								
							</view>
						</view>
						<view class="index-sort grid col-3 tool-sort">
							<view class="index-sort-box">
								<waves itemClass="butclass">
									<view class="index-sort-main" @tap="toPage('使用攻略',raiders)">
										<view class="index-sort-i" style="background-color: #66cccc;">
											<text class="cuIcon-appreciate"></text>
										</view>
										<view class="index-sort-text">
											使用攻略
										</view>
									</view>
								</waves>
							</view>
							<!--  #ifdef H5 || APP-PLUS -->
							<!--  #endif -->
							
							<!--  #ifdef H5 || APP-PLUS -->
							<view class="index-sort-box">
								<waves itemClass="butclass">
									<view class="index-sort-main" @tap="toLink('../user/post?type=add')">
										<view class="index-sort-i" style="background-color: #6699cc;">
											<text class="cuIcon-edit"></text>
										</view>
										<view class="index-sort-text">
											发布文章
										</view>
									</view>
								</waves>
							</view>
							<!--  #endif -->
							<view class="index-sort-box">
								<waves itemClass="butclass">
									<view class="index-sort-main" @tap="goPage('/pages/contents/randlist')">
										<view class="index-sort-i" style="background-color: #6666cc;"> 
											<text class="cuIcon-refresh"></text>
										</view>
										<view class="index-sort-text">
											随机阅读
										</view>
									</view>
								</waves>
							</view>
							
							
						</view>
					</view>
		
          <view class="data-box">
          			<view class="cu-bar bg-white">
          				<view class="action data-box-title">
          					<text class="cuIcon-titles text-rule"></text> 站内导航
          				</view>
          				<view class="action more">
          					
          				</view>
          			</view>
          			<view class="index-sort grid col-3 tool-sort">
          							
          				
          				<!--  #ifdef H5 || APP-PLUS -->
          								<view class="index-sort-box">
          									<waves itemClass="butclass">
          										<view class="index-sort-main" @tap="goPage('/pages/ads/home')">
          											<view class="index-sort-i" style="background-color: #caffff;">
          												<text class="cuIcon-choicenessfill"></text>
          											</view>
          											<view class="index-sort-text">
          												广告合作
          											</view>
          										</view>
          									</waves>
          								</view>
          				
          				<view class="index-sort-box">
          									<waves itemClass="butclass">
          										<view class="index-sort-main"  @tap="goPage('/pages/contents/shop')">
          											<view class="index-sort-i" style="background-color: #c1ffe4;">
          												<text class="cuIcon-taoxiaopu"></text>
          											</view>
          											<view class="index-sort-text">
          												积分商城
          											</view>
          										</view>
          									</waves>
          								</view>
										
										<view class="index-sort-box">
										<waves itemClass="butclass">
											<view class="index-sort-main" @tap="goPage('/pages/home/yhcz')">
											 <view class="index-sort-i" style="background-color: #bbffbb;">
											<text class="cuIcon-peoplefill"></text>
											     </view>
											        <view class="index-sort-text">
											          		用户查找
											          </view>
											    </view>
											  </waves>
											</view>
										
										<view class="index-sort-box">
									<waves itemClass="butclass">
										<view class="index-sort-main" @tap="goPage('/pages/contents/imagetoday')">
										 <view class="index-sort-i" style="background-color: #a6ffff;">
										<text class="cuIcon-picfill"></text>
										     </view>
										        <view class="index-sort-text">
										          		图库
										          </view>
										    </view>
										  </waves>
										</view>
										
				      <view class="index-sort-box">
									<waves itemClass="butclass">
										<view class="index-sort-main" @tap="goPage('/pages/contents/recommend')">
											<view class="index-sort-i">
												<text class="cuIcon-choicenessfill"></text>
											</view>
											<view class="index-sort-text">
												精选作品
											</view>
										</view>
									</waves>
								</view>
				<view class="index-sort-box">
									<waves itemClass="butclass">
										<view class="index-sort-main" @tap="goPage('/pages/contents/blackhouse')">
											<view class="index-sort-i" style="background-color: #333;">
												<text class="cuIcon-warnfill"></text>
											</view>
											<view class="index-sort-text">
												小黑屋
											</view>
										</view>
									</waves>
								</view>
								
				<!--  #endif -->
          		</view>
          	</view>
		<view class="data-box">
					<view class="cu-bar bg-white">
						<view class="action data-box-title">
							<text class="cuIcon-titles text-rule"></text> ai问答
						</view>
						<view class="action more">
							
						</view>
					</view>
					<view class="index-sort grid col-3 tool-sort">
						<view class="index-sort-box">
							<waves itemClass="butclass">
								<view class="index-sort-main" @tap="siyue">
									<view class="index-sort-i " style="background-color: #00e3e3;">
										<text class="cuIcon-delete"></text>
									</view>
									<view class="index-sort-text">
										垃圾分类
									</view>
								</view>
							</waves>
						</view>
						
						<view class="index-sort-box">
							<waves itemClass="butclass">
								<view class="index-sort-main" @tap="ewm">
									<view class="index-sort-i"style="background-color: #02f78e;" >
										<text class="cuIcon-footprint"></text>
									</view>
									<view class="index-sort-text">
										绿色出行
									</view>
								</view>
							</waves>
						</view>
						
						
						
						<view class="index-sort-box">
							<waves itemClass="butclass">
								<view class="index-sort-main">
									<view class="index-sort-i" style="background-color: #00ec00;" @tap="xyx">
										<text class="cuIcon-creative"></text>
									</view>
									<view class="index-sort-text">
										环保生活小技巧<text class="text-sm text-gray margin-left-sm"></text>
									</view>
								</view>
							</waves>
							
						</view>
						
						<view class="index-sort-box">
							<waves itemClass="butclass">
								<view class="index-sort-main" @tap="goPage('/pages/contents/foreverblog')">
									<view class="index-sort-i " style="background-color: #01b468;">
										<text class="cuIcon-global"></text>
									</view>
									<view class="index-sort-text">
										可再生资源利用
									</view>
								</view>
							</waves>
						</view>
						
						<view class="index-sort-box">
							<waves itemClass="butclass">
								<view class="index-sort-main">
									<view class="index-sort-i" style="background-color: #01814a;">
										<text class="cuIcon-btn"></text>
									</view>
									<view class="index-sort-text">
										通用翻译
									</view>
								</view>
							</waves>
							
						</view>
					
					</view>
				</view>
				
				<view class="content">
				    <view class="ad-view">
				      <ad adpid="1945254508" ></ad>
				    </view>
				  </view>
		
		<view class="ads-banner" v-if="bannerAdsInfo!=null">
			<image :src="bannerAdsInfo.img" mode="widthFix" @tap="goAds(bannerAdsInfo)"></image>
		</view>
		<!--加载遮罩-->
		<view class="loading" v-if="isLoading==0">
			<view class="loading-main">
				<image src="../../static/loading.gif"></image>
			</view>
		</view>
		<!--  #ifdef H5 || APP-PLUS -->
		<!--  #endif -->
		<!--加载遮罩结束！-->
		<!--  #ifdef APP-PLUS -->
		<view style="height: 100upx;"></view>
		<Tabbar :current="1"></Tabbar>
		<!--  #endif -->
	</view>
</template>

<script>
	import waves from '@/components/xxley-waves/waves.vue';
	// #ifdef APP-PLUS
	import Tabbar from '@/pages/components/tabBar.vue'
	// #endif
	import { localStorage } from '../../js_sdk/mp-storage/mp-storage/index.js'
	export default {
		data() {
			return {
				StatusBar: this.StatusBar,
				CustomBar: this.CustomBar,
				NavBar:this.StatusBar +  this.CustomBar,
				AppStyle:this.$store.state.AppStyle,
				
				userInfo:null,
				token:"",
				isLoading:0,
				raiders:this.$API.GetRaiders(),
				toolid:0,
				
				noticeSum:0,
				
				topList:[],
				metaList:[],
				tagList:[],
				recommendList:[],
				isLoading:0,
				
				ads:"",
				bannerAds:[],
				bannerAdsInfo:null,
				
				noticeSum:0,
				token:"",
				// 广告
				title: 'ad',
				
				
			}
		},
		onPullDownRefresh(){
			var that = this;
			that.loading();
			var timer = setTimeout(function() {
				uni.stopPullDownRefresh();
			}, 1000)
		},
		onShow(){
			var that = this;
			that.getAdsCache();
			// #ifdef APP-PLUS
			uni.hideTabBar({
				animation: false
			})
			that.getAds();
			
			plus.navigator.setStatusBarStyle("dark")
			// #endif
			that.allCache();
			if(localStorage.getItem('token')){
				
				that.token = localStorage.getItem('token');
			}
			that.unreadNum();
			
		},
		onLoad() {
			var that = this;
			// #ifdef APP-PLUS || MP
			that.NavBar = this.CustomBar;
			// #endif
			that.loading();
		},
		methods:{
				
			getAdsCache(){
				var that = this;
				if(localStorage.getItem('bannerAds')){
					that.bannerAds = JSON.parse(localStorage.getItem('bannerAds'));
					
					var num = that.bannerAds.length;
					if(num>0){
						var rand = Math.floor(Math.random()*num);
						that.bannerAdsInfo = that.bannerAds[rand];
					}
				}
			},
			loading(){
				var that = this;
				that.getRecommend();
				that.getTopList();
				that.getMetaList();
				that.getTagList();
			},
			replaceSpecialChar(text) {
			  text = text.replace(/&quot;/g, '"');
			  text = text.replace(/&amp;/g, '&');
			  text = text.replace(/&lt;/g, '<');
			  text = text.replace(/&gt;/g, '>');
			  text = text.replace(/&nbsp;/g, ' ');
			  return text;
			},
			formatDate(datetime) {
				var datetime = new Date(parseInt(datetime * 1000));
				var year = datetime.getFullYear(),
					month = ("0" + (datetime.getMonth() + 1)).slice(-2),
					date = ("0" + datetime.getDate()).slice(-2),
					hour = ("0" + datetime.getHours()).slice(-2),
					minute = ("0" + datetime.getMinutes()).slice(-2);
				var result = year + "-" + month + "-" + date + " " + hour + ":" + minute;
				return result;
			},
			allCache(){
				var that = this;
				if(localStorage.getItem('topList')){
					that.topList = JSON.parse(localStorage.getItem('topList'));
					var timer = setTimeout(function() {
						that.isLoading=1;
						clearTimeout('timer')
					}, 300)
				}
				if(localStorage.getItem('recommendList')){
					that.recommendList = JSON.parse(localStorage.getItem('recommendList'));
				}
				if(localStorage.getItem('find_metaList')){
					that.metaList = JSON.parse(localStorage.getItem('find_metaList'));
				}
				if(localStorage.getItem('find_tagList')){
					that.tagList = JSON.parse(localStorage.getItem('find_tagList'));
				}
			},
			getAds(){
				var that = this;
				
				that.$Net.request({
					url: that.$API.GetAds(),
					header:{
						'Content-Type':'application/x-www-form-urlencoded'
					},
					method: "get",
					dataType: 'json',
					success: function(res) {
						if(res.data.isAds==1){
							that.ads= res.data.ad1.split("|");
						}
						
					},
					fail: function(res) {
						
					}
				})
			},
			getRecommend(){
				var that = this;
				var data = {
					"type":"post",
					"isrecommend":1
				}
				that.$Net.request({
					url: that.$API.getContentsList(),
					data:{
						"searchParams":JSON.stringify(that.$API.removeObjectEmptyKey(data)),
						"limit":5,
						"page":1,
						"order":"modified"
					},
					header:{
						'Content-Type':'application/x-www-form-urlencoded'
					},
					method: "get",
					dataType: 'json',
					success: function(res) {
						
						if(res.data.code==1){
							var list = res.data.data;
							if(list.length>0){
							
								that.recommendList = list;
								
							}else{
								that.recommendList = [];
							}
							localStorage.setItem('recommendList',JSON.stringify(that.recommendList));
						}
					},
					fail: function(res) {
						
					}
				})
			},
			getTopList(){
				var that = this;
				var info = {
					"type":"post"
				}
				that.$Net.request({
					url: that.$API.getContentsList(),
					data:{
						"searchParams":JSON.stringify(that.$API.removeObjectEmptyKey(info)),
						"limit":5,
						"page":1,
						"order":"commentsNum"
					},
					header:{
						'Content-Type':'application/x-www-form-urlencoded'
					},
					method: "get",
					dataType: 'json',
					success: function(res) {
						if(res.data.code==1){
							var list = res.data.data;
							if(list.length>0){
							
								that.topList = list;
								localStorage.setItem('topList',JSON.stringify(list));
							}
						}
						var timer = setTimeout(function() {
							that.isLoading=1;
							clearTimeout('timer')
						}, 300)
					},
					fail: function(res) {
						uni.showToast({
							title: "网络开小差了哦",
							icon: 'none'
						})
						var timer = setTimeout(function() {
							that.isLoading=1;
							clearTimeout('timer')
						}, 300)
					}
				})
			},
			getMetaList(){
				var that = this;
				var data = {
					"type":"category",
					"parent":0
				}
				that.$Net.request({
					url: that.$API.getMetasList(),
					data:{
						"searchParams":JSON.stringify(that.$API.removeObjectEmptyKey(data)),
						"limit":15,
						"page":1,
						"order":"order"
					},
					header:{
						'Content-Type':'application/x-www-form-urlencoded'
					},
					method: "get",
					dataType: 'json',
					success: function(res) {
						if(res.data.code==1){
							var list = res.data.data;
							if(list.length>0){
							
								that.metaList = list;
								localStorage.setItem('find_metaList',JSON.stringify(that.metaList));
							}
						}
					},
					fail: function(res) {
					}
				})
			},
			goAds(data){
				var that = this;
				var url = data.url;
				var type = data.urltype;
				// #ifdef APP-PLUS
				if(type==1){
					plus.runtime.openURL(url);
				}
				if(type==0){
					plus.runtime.openWeb(url);
				}
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
			},
			getTagList(){
				var that = this;
				var data = {
					"type":"tag"
				}
				that.$Net.request({
					url: that.$API.getMetasList(),
					data:{
						"searchParams":JSON.stringify(that.$API.removeObjectEmptyKey(data)),
						"limit":20,
						"page":1,
						"order":"count"
					},
					header:{
						'Content-Type':'application/x-www-form-urlencoded'
					},
					method: "get",
					dataType: 'json',
					success: function(res) {
						if(res.data.code==1){
							var list = res.data.data;
							if(list.length>0){


								that.tagList = list;
								
								localStorage.setItem('find_tagList',JSON.stringify(that.tagList));
							}
						}
					},
					fail: function(res) {
					}
				})
			},
			toPage(title,cid){
				var that = this;
				
				uni.navigateTo({
				    url: '/pages/contents/info?cid='+cid+"&title="+title
				});
			},
			toSearch(){
				var that = this;
				
				uni.navigateTo({
				    url: '/pages/contents/search'
				});
			},
			toCategoryContents(title,id){
				var that = this;
				var type="meta";
				uni.navigateTo({
				    url: '/pages/contents/contentlist?title='+title+"&type="+type+"&id="+id
				});
			},
			toTopContents(title,id){
				var that = this;
				var type="meta";
				uni.navigateTo({
				    url: '/pages/contents/contentlist?title='+title+"&type=top&id="+id
				});
			},
			toInfo(data){
				var that = this;
				
				uni.navigateTo({
				    url: '/pages/contents/info?cid='+data.cid+"&title="+data.title
				});
			},
			toAlltag(){
				var that = this;
				
				uni.navigateTo({
				    url: '/pages/contents/alltag'
				});
			},
			toAllcategory(){
				var that = this;
				uni.navigateTo({
				    url: '/pages/contents/allcategory'
				});
			},
			goPage(url){
				var that = this;
				
				uni.navigateTo({
				    url: url
				});
			},
			siyue(){
				var that = this;
				var url = "https://faschat.zyai.online/";
				// #ifdef APP-PLUS
				plus.runtime.openWeb(url)
				
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
				// #ifdef MP
				uni.setClipboardData({
				  data: url,
				  success: () =>
				    uni.showToast({
				      title: '链接已复制'
				    })
				})
				// #endif
				uni.showToast({
												      title: '无法打开，试试左上角浏览器打开',
													  duration:3000
													  
												   })
			},
			ewm(){
				var that = this;
				var url = "https://faschat.zyai.online/";
				// #ifdef APP-PLUS
				plus.runtime.openWeb(url)
				
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
				// #ifdef MP
				uni.setClipboardData({
				  data: url,
				  success: () =>
				    uni.showToast({
				      title: '链接已复制'
				    })
				})
				// #endif
			},
			xyx(){
				var that = this;
				var url = "https://faschat.zyai.online/";
				// #ifdef APP-PLUS
				plus.runtime.openWeb(url)
				
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
				// #ifdef MP
				uni.setClipboardData({
				  data: url,
				  success: () =>
				    uni.showToast({
				      title: '链接已复制'
				    })
				})
				// #endif
			},
			
			toRecommend(){
				var that = this;
				
				uni.navigateTo({
				    url: '/pages/contents/recommend'
				});
			},
			toGroup(){
				var url = that.$API.GetGroupUrl();
				// #ifdef APP-PLUS
				plus.runtime.openURL(url) 
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
			},
			toAds(url){
				// #ifdef APP-PLUS
				plus.runtime.openURL(url) 
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
			},
			unreadNum() {
				var that = this;
				that.$Net.request({
					
					url: that.$API.unreadNum(),
					data:{
						"token":that.token
					},
					header:{
						'Content-Type':'application/x-www-form-urlencoded'
					},
					method: "get",
					dataType: 'json',
					success: function(res) {
						if(res.data.code==1){
							that.noticeSum = res.data.data;
						}
					},
					fail: function(res) {
						uni.showToast({
							title: "网络开小差了哦",
							icon: 'none'
						})
					}
				})
			},
			toLink(text){
				var that = this;
				
				if(!localStorage.getItem('token')||localStorage.getItem('token')==""){
					uni.showToast({
						title: "请先登录哦",
						icon: 'none'
					})
					return false;
				}
				uni.navigateTo({
					url: text
				});
			},	
		    
		},
		
		// #ifdef APP-PLUS
		components: {
			waves,
			Tabbar
		},
		// #endif
		
		// #ifdef H5 || MP
		components: {
			waves
		},
		// #endif
	}
</script>

<style>
</style>