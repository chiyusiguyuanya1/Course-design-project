<template>
	<view>
		<!--文章推流广告区域-->
		<view class="cu-card article no-card" :class="isTop?'topContents':''" v-if="item.isAds" @tap="goAds(item)">
			<view class="cu-item shadow">
				<view class="title">
					<view class="text-cut">{{item.name}}</view>
				</view>
				<view class="content article-content" style="position: relative;">
					 <image :src="item.img"
					  mode="aspectFill"></image>
					<view class="desc">
						<view class="text-content">{{item.intro}}</view>
						<view class="ads-more">了解更多<text class="cuIcon-right"></text></view>
					</view>
					<text class="ads-ico">AD</text>
				</view>
			</view>
		</view>
		<!--文章推流广告区域结束-->
		<view class="cu-card article no-card"  @tap="toInfo(item)" v-else>
			<view class="topic-boxx">
							<view class=""></view>
							<view class="topic-main">
								
							<image class="topic-main":src="item.images[0]" mode=""></image>
							<view class="topic-textt" v-if="item.vipkj!=1">{{(item.text)}}</view>
							<view class="topic-textt" v-if="item.vipkj==1">会员可查看文章！</view>
							<view class="topic-textt" v-if="item.pdbfvip[0]==dbpdbfvip">会员可查看文章！</view>
							<view class="topic-textzd margin-right-xs" v-if="item.istop==1" >置顶</view>
							<view class="topic-textgk cuIcon-attention" >{{(item.views)}}</view>
							<view class="topic-textdzz cuIcon-like" >{{(item.likes)}}</view>
							<view class="topic-textpll cuIcon-comment" >{{(item.commentsNum)}}</view>
							<!-- <view class="topic-textsj" >{{item.created | formatDate}}</view> -->
							<view class="topic-textsjj" >{{formatDate(item.created)}}</view>
							</view>
						<!-- </view> -->
						   
						   <!-- <view class="topic-texttt " >{{(item.title)}}</view>
						   <view class="topic-xd">{{(item.authorInfo.name)}}
						   <view class="topic-xdd " >{{(item.category[0].name)}}</view> -->
						   
						   <view class="topic-texttt " >{{(item.title)}}</view>
						  <view class="content-author" >
						  
						  	<image :src="item.authorInfo.avatar" mode="aspectFill"></image>
						  	<text class="content-author-name">{{item.authorInfo.name}}</text>
						  	<text class="article-category" v-if="item.category.length>0">{{item.category[0].name}}</text>
						  </view>
						  
						   </view>
						 <!-- </block> -->
						</view>
		</view>
	</view>
	
</template>

<script>
export default {
    props: {
        item: {
		  type: Object,
		  default: () => ({})
		},
		isTop: {
		  type: Boolean,
		  default: false
		}
    },
	name: "articleItem",
	data() {
		return {
			dbpdbfvip:"/hidev",
		};
	},
	methods: {
		subText(text,num){
			if(text.length < null){
				return text.substring(0,num)+"……"
			}else{
				return text;
			}
			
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
		formatNumber(num) {
		    return num >= 1e3 && num < 1e4 ? (num / 1e3).toFixed(1) + 'k' : num >= 1e4 ? (num / 1e4).toFixed(1) + 'w' : num
		},
		toInfo(data){
			var that = this;
			
			uni.navigateTo({
			    url: '/pages/contents/info?cid='+data.cid+"&title="+data.title
			});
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
	}
}
</script>

<style>
</style>