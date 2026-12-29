<#assign CACHE_VERSION = "v=1736410734.10">
<!DOCTYPE html>
<html>
<head>
    <script>
        let base = "${base}";
        let baseFull = "${base}" + "${customPrePath}";

        /**
         * 获取url参数
         */
        function getRequestUrl() {
            let url = location.search;
            let theRequest = new Object();
            if (url.indexOf("?") != -1) {
                let str = url.substr(1);
                strs = str.split("&");
                for (let i = 0; i < strs.length; i++) {
                    theRequest[strs[i].split("=")[0]] = decodeURI(strs[i].split("=")[1]);
                }
            }
            return theRequest;
        }

        let token = getRequestUrl().token;
        if (token == "" || token == null) {
            token = window.localStorage.getItem('JmReport-Access-Token');
        }
        //update-begin-author:liusq---date:2024-10-30--for: [TV360X-2957]仪表盘多租户的问题 #3078
        if (token == "" || token == null) {
            token = '${token!''}'
        }
        //update-end-author:liusq---date:2024-10-30--for: [TV360X-2957]仪表盘多租户的问题 #3078
        window.localStorage.setItem('JmReport-Access-Token', token);

        //update-begin---author:wangshuai ---date:20220708  for：[JMREP-2661]多租户权限集成------------
        let tenantId = getRequestUrl().tenantId;
        if ("" == tenantId || null == tenantId) {
            tenantId = window.localStorage.getItem('JmReport-Tenant-Id');
        }
        //update-begin-author:liusq---date:2024-10-30--for: [TV360X-2957]仪表盘多租户的问题 #3078
        if ("" == tenantId || null == tenantId) {
            tenantId = '${tenantId!''}'
        }
        //update-end-author:liusq---date:2024-10-30--for: [TV360X-2957]仪表盘多租户的问题 #3078
        window.localStorage.setItem('JmReport-Tenant-Id', tenantId);
        //update-end---author:wangshuai ---date:20220708  for：[JMREP-2661]多租户权限集成------------
    </script>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>积木报表 BI工作台—免费数据可视化</title>
    <link rel="stylesheet" href="${base}${customPrePath}/drag/list/core/css/drag.css?${CACHE_VERSION}">
    <link rel="shortcut icon" href="${base}${customPrePath}/drag/list/core/img/logo.png?${CACHE_VERSION}" type="image/x-ico">
    <!-- vue -->
    <script type="text/javascript" src="${base}${customPrePath}/drag/list/core/cdn/vue/vue.min.js"></script>
    <!-- iview -->
    <link rel="stylesheet" type="text/css" href="${base}${customPrePath}/drag/list/core/cdn/iview/iview.css">
    <script type="text/javascript" src="${base}${customPrePath}/drag/list/core/cdn/iview/iview.min.js"></script>
    <!-- axios -->
    <script src="${base}${customPrePath}/drag/list/core/cdn/axios/axios.min.js"></script>
    <script src="${base}${customPrePath}/drag/list/core/cdn/axios/qs.min.js"></script>
    <!-- core -->
    <script src="${base}${customPrePath}/drag/list/core/js/request.js?${CACHE_VERSION}"></script>
    <script src="${base}${customPrePath}/drag/list/core/api/api.js?${CACHE_VERSION}"></script>
    <!-- dayjs -->
    <script src="${base}${customPrePath}/drag/list/core/js/dayjs.min.js"></script>
</head>
<body>
<!--引入自定义组件-->
<#include "./common/comps.ftl">
<div id="app" style="padding-left: 30px;">
    <div class="layout" style="margin-left: -30px;overflow: hidden">
        <Layout>
            <Header style="height: 55px;" class="header-bg-color">
                <div class="jimu-tabs">
                    <div class="jimu-header tabs-header">
                        <div class="jimu-logo">
                            <svg class="aui-logo" @click="toWebsite" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="223" height="70" viewBox="0 0 223 70" enable-background="new 0 0 223 70" xml:space="preserve">  <image id="image0" width="223" height="70" x="0" y="0" href="data:image/png;base64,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UmVhZHlxyWU8AAADJWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDUgNzkuMTYzNDk5LCAyMDE4LzA4LzEzLTE2OjQwOjIyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo2QTMwOEM5RkNFNzcxMUVGQkEzRTg5MjhCMUZENDBDNCIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo2QTMwOEM5RUNFNzcxMUVGQkEzRTg5MjhCMUZENDBDNCIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjIuMCAoTWFjaW50b3NoKSI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkRGMEJDNDJDQjE3MDExRUZCNDRERDZBMjVGQkJBMDc5IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkRGMEJDNDJEQjE3MDExRUZCNDRERDZBMjVGQkJBMDc5Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+qtqjYAAAH25JREFUeNrsXQl4FFW2PrX0mnQnIQlkYZF9R5BBBWVV0ecgIzqM85RxVBzUNy6A4sobHjOIoiIqI26j83CfcZdREfWNihsiKLJDIGwhe7rT+1Jd9c6prk4qId1dnXR3gvb9KLrTtd2qOv/9/3PuubcYSZIgUzIlU9Jf2MwtyJRM6ZzCmPliTRu6g8c7fDKTrvQiBkJ98bREt6mmXEZeJDjoESr/lXnUmdLlwGfSaQOfJ9Bx8Jl1xVIolHrUqdHHcfLXzXjOK7zByv2ZR54pXQZ8Rr4kKQcSydRFFlgmIFs9j/+JDH5hGD1I4gFEXE+PwCqQSGeRwMyH6LRVIdE4yCcccmYee6Z0hcJ39AA+wdH0fe7cK5/ct69s5mmnjV726KNr1shsx1uukhB4fpGDmZO8cM0VHuDQ/ENiii8McR7MAnj6BTN8+LUJjFywCOtxOcNYnso89kxJWtMutb8t55GfklKJJUvuyl669L7r6PuxYxWr8GNNmHfE8b4Qi58SrL6tEXpfhCxUIVNlWH9yKborRLKoqAeXhOCDX5mwkeDAyHuGBcSMwWRKV2E+KWky0HfBBeft27x5y4BJk85+s7z8cETZBiVF/vl9+FGGS5WiPlk9gBBIAv+eoDSRWnFxoa/aKMlID0d4OCHzyDPlJyM7IwVZjwx78N1339Zj+fKHqlWrQpEvAYFR2M4K0Pde1KSjAMoXAjRuAdAlkfHoHIT9RpSeh5mm4IvCt5mSKV0DfEySY4+tgHdiISgaugPkX4qAQ12YcxZAfRLBFykEMyEDt0zpuiWpneyLF9/e/7rrrrk/Ltd6DgAcWoTOIW5a8xKCMUVXxkEmjSBTfvqyc8mSu9g333x32/btO7NmzrzwvHfffX9smxvKnW/ItsdfCrOSDppZT2xj22jEHGtdpmTKyQA+MXndbgW7d+/Noi979+4fGndrvfJJ0hBdQLAoTHUMl2xc8hQw0m8Uza1WANdDWS8qrEbralV/Z0qm/NyYLxgMMnl5uWJtbR2bnZ3t17xjIcBH6w3wzhdmGDPQD3Ov84C9jIWnVpuh1s5CnkWCX5/jhcETBZnp9nyug3c+N4LNyUD3PBF+eZYPBk8QwuD0n7wApEAV3sMxer1++733PliRMc0M+DQXnU6nFoHaBCETZr3Vr2XBuq9yCMLw3jdG2LqTh8O1xqbDLH7aCv96tB7sThbmLM5rgbBbV4vwyAI73DLfHe4/7ILlnnsW9UJgDQoGhZ4ej2eEy+Ue6Pf78x0OZ3F9fUO+y+UyPPnks4aGBht7003X34a7rEQZ310QBJ0kSe3uHmEYhsfiX7r0vrpkXs+ddy4c9+qrr38pihKdI+p2NGJGp+Olyy679Izlyx/6IQO3FIGv/ZQJkGUS5S9GToC3PjUp4BIUdIYdwRm35Cl/07qQah0D81flwn+c6YdBY3Gfus65jNtvn38OgmeWx+Pt4/V6CxBYRfh3HgLLuGbNM3qbza5J4CPzyUm0zz77fAUClUPjbrdni8bPcBwnTZw4oQaX8xEAPybjWkVRzD506Ijm+HQoFMrOQK0rgo8qwbWkyzlTXXDtXDc0VLNw20NWOFLFgSCvZOF3U50wd64HbDW47kErlFdyCEEO3vjECHdNdnUa+LZu3fb0xx//u19Hj8OyjAy+Y8cqeJU+6Ehh0BUoqqmp3YRsmoMsGOhoHbFBCBLjaRkLio0JXhMbTPb9RoUwvz37rV795CPtPecddyw4GxvXX6h/u/nmRfKn2Wz67v77//zFSQe+SPGHOJj+Cx+88KINwBQOunz7vR7uf9EqQ/OC073w/Kv2cHQU15WVcbBoTTd5XV0jm/6cbVUhidie/SZMOKNm9OhRa1AeVhuNhr0PPPDIZ+j/FT/66BrJ7fYk7Yr27t1vRLk7E7++/lNgDQTRqnbuuqpnz1Jh2LAhhwYPHvh4ImA8ePDQstdee2tyW+tmz571GX5MOWnBR+iZfY4XgNy9nbgMJInTvG7OBZ7wOhJPQ+QmuIkvjfrO7XfIy8utwIdaXFpabO/evbCivPzwgB07dmXF22/AgP6foixd2pL9WE0y7fe/v+JVq9XydSAQ6PXSS/+4FcHFxJF/uRmxF1YVuAzYsOGTVWPHjlkyefLZ1z/88Op/pLseXS42KJKUoRxQLuzSCaGI8pIgPwfXOZrXBVWhCK+fCbuJnVRGjRpxFj5Q3aZN3xWuW/fB6JEjh3+mZT/0D7u3RaRa9i0u7vEQttyPPfXUc4tKS0t8WsRFBnoty5Yt3+c+++zaV6655nd/+9mDTwhFa7wlMBkkVaZoK6sKqOIwnVDQl2qRIuDxeLqn+pw+n/9UVRAknVeeUNIe+oZdOsmvsdHBPPfcC3MXLrzpsp81+E507lVPXIwVqIBO9fnaCEqIGrdLll5O29WvWLHqqwTuA9x//8ObTwYW/OyzL55M5/l4UdUoyfbLsLIXJbbRWKnXp6UQ0YVOTjljNBobtWxnMBjqOsMX/+Mf5y2ur2+YiOBISKxzHBdAVi968813tSkZQYBLL/3VlyaTqQZ9Tn0ipzKZjMeQka5N9NrQj7Or/3a73YY9e/aZtEhQYr90+X+8ys6VGYfa7iGPtz4lnIxm4fZ1/STOu+66ddDevfvXkvRjWVZCA/Xv3Ll7rJZ9d+zYdf7s2bM+RcM0oKHqe/Xq+Rbu/3CszutklB9++PHGL7/8pkeq7w1eF7zxxjsT2rNvTo6VHnzC4EMQ5bX+7Z57FvXZt69s7YYNn0wimRlt36NHj92AH+kFXyL6JdlwECW1z9fyRJTVEoF9IMi0EMpqGdqZ048GAsFhyARntmff77/fZsWlKXx97rlT8x5//Oll2dlZKa0z+mFd3uUIJVH23HvvgzTCcwr1D8bqpjh48NCpaZOdHXEwpCTVoJ766JSqSBIT/qpQ7Yj+QXjt0zD4rNlic8AFt/HKrBjeTz6GDk76IklSWny3gQMHfIiSd1J79vX7/YavvtqkiTVRCcD48adX6/X6hCOtyHyVb7+d3FkfqV9vyJBBy7XI0C4LvqR4+AQwN8C8i72g17PQvyQIl13gCydJ07pKgD/9wQXTzwgnSJwxIgBQo+yLn1f80gfbDzrB6WXhctrP1TkKVa/X7bvwwvN38TznR2OjuCuLD3eElgc8cuRwd//+falXU0IGtfTqVfre2WePz1658rGU1nnt2pd+1959ab6er7/+1qklw4XneWLzktbR4M4seM+/xWcz+aQGX1IKguiSWV64ZLY3PMyIXGUbhFmM2ko03zPP84dBRUOHgoo/iPsNHRGEd56rb04DrYROYb/77lu5Cz+Gq3+77LJLP8YHfE68fU89deSGF1989RL1b4sX3z4w3dP4I6ByXS73uRCjjxF9WrPJZPx3MBjM19xAo++K24+6886FXDAoDMKfvFEYX4eNl/2BBx75qDPNsbS0uBx9xpMLfNiy1RQV9UjcYjgFcASoyIxmOtW6gAIqdSAGlG0cyhUwCii5zm1Hxo4d01BZWWUZM2bUXq/XqymH0uFwnDJt2uTD+/aVlfTu3bOB5BzHcdXprnttbd38NWueWRJvuxtuuPa+J574291aA0K0nU6n27Fp03c71q//aHCsbbOyzBKNAEn1kKrGRkdptHUFBflbO4X5PELzMzfwJ0r6m26dN7W6unYe+SWt+rFC2Coa1q17n22XIo3MNtae0oXmI9u+fWdeIBDA1rOkGIG0Wys5lJcfKqaUJ4/HUxCJ4aS77thY9NWyHQKpMkEfVp5c6+KLZ8TteqFcVkEQqB4pBd+uXXtOieJjSu3p2mg3+Fg2jBNvoKqVo9wSP7fe/l+lK1as+j/qt4lXaBhNVCeRgdR2B3diR3thYYFQUXGct1iynVo72ck+LRYLpYbp8vJygw0NNjW/pxF8Pk3vDTAaDTsSBR8VvEaKNp4eb3v0e/vjxxepuk7q1nnttbfaVHwXXXThO+gCpO2es6zIACOe+Kwjv0c+0XEOoqzUxDNDhgza2fbZFGmYjiXN3YPoM3Xz+/1sq2ZGi3GykbC/0+nSdRbzYYOpKR3OZDLtxGvVJ3p86jDXsp3P5xuQiuuj4UAzZ164NdqohIkTJ1Qi8GalNeAiKTZi5ktRdlaolCDT4vOBZY/XLLhjXk+7vXGeouWlNhxyHfor9r/+9alVbXERR4LlIC71aWA+IQx2Nk1MiHKzAA2HUe4Di4smDxQbNa/BYCCwZWlRFa1YaJvqOGLHwOfOj38+o+zbI/gKEj0+XuMRjfK3TxJ8b1tLOes2oGqLGnkm4E2adNb4jRu/SmuDxwuiEXQ8qh4phAAsko2XABcSTfLvQaF5/aoVT1Tjqr9IqkbdJ7jiYaGpfyefVewjmAZ5SMK3EP/liE1uZSrlHDY6QZZlI4bmQd/IrRF8PgSRXzlGQuesrKxecPPNN2yi72+9ta5DcV6Hwxl3GBPK4lBlZRWljGW1A3zlWrbzeLylHX0WlCamZTvy8RSpOSvdwJOfvdhkjyIyX43KGRyg/Nq8Pjy/O2NlVFntJj7mMyOjqjFwkjxQdsWH2bCo2A1Gv5TynE2eOuGPMPDI+1ky5hj5PUqhlHWt0FwrkQigDlsrBJVb467EkqzaP9Ja1q596Qr8uCI5EcDGuH2S6MsGKyvleloSlOQsKoO92sDnyU+H4dOA2unTp60tLi76S2fFCJD5ysCoKxyPXt1Ss66Y8hGpBRX1nJyyZdVzbiZsE1z4VZMRRiNXkIbeCSzkGkUwmghQJ9JZZAcLhGDtRrO8JBIj0WKOTJtMJIHPy4Ddx8rS08iFQJT015p47nLlGq2qXek0DpVnSty8RQRhiV/wfa3lRiKASrDVZhQQcbRo9fki4EPJxZI/pUz1wKSggTBHAYd19eon4/pxVqvVq1xrotMcW/V6fRmqAerzi7kh+r1pAR9Fl2kYEbLfNbNnz/p80KABv1dS0NIHPhNXejbH6zdKoghe+XVfQix11qZB2MnVOSEBmsjRAOEJOaNBiFViCw3QnLqthh39TdNE6CH6EDLaxgknzhsYqY+EwMuR3wfjExrQ+No0QNo4p7nePDK69TyO1Z9nZPUTfaIjbvQNpVhOxLBEUWK0polREjYapRxgCYXfm0ZSomHw4IFev9/PJyPBOsKoNFVFFD9rWKxk42bwWZzQDvlOMhUN215QkC/W1dWzceSvNZ0AoOumIMyQIYN2L1x409XpHNGODzf0nhhiIRDyQ6+SfpDbLS9u65SMmIhOr4fq41VQU+9EcBTKb4qWwt3pZIFf4DbjETG9fSEPdM/PhR4lRRAMBNoVwKw8VgkFPQqojyrutrSNvcEGFccrQM8ZkeHFf1oZ3UCHFIwnI/2RSYU4jhW0djUgIFzoD3mVIBbd+94Evr1795uTfd+jpawFAsGBWpKYs7LMNoX5EnJO8bqMis8YQPAZ48hfY2dIQEoFRH/2lXvuWfRNuhiQB5b9Jij4pusMDMy98Q8w7swzwG6zpTxKT8EFa44V1jy8Gt5b9wqYuEKJYdgZXsEpZxiYOct33pCrd0FBIVx1/VxqdSmht9kvIkZIdgoWHlOP4EPjguefWQsHynchA+YUBzjTaSAEN8YxMFYVFWykAIxW2RlhEoXl0p4DiYDvpWU7s9lcq9QzId8Z76dJka0+JRQWtdjtjTxFUzsy16gymVFrhiulznXVrHBtsuDnn39JbkZJesAnSTkhyQtF3frBKX37Qk11NbhdbnB7vDJHZWWZgEegJCvXkI5DRkYJt7l5uXBK/36yNJTCcVbK/dtq5LOJB0sl8EJxcTFulwcNdXUkj8Bmd4DRYIDcXCtonb5OazCDopVBrFdBYQEUFRch+LYpTC2a4xuwUBw5RyKj0xWfT0adz+cjIBRBeIooQBk0u7q6Zg4C2dv6mMhUeAs5b58+va+qra37bzScMdRt0YbkM+fm5mymYUrR6qA1vI+NSlV7nnnER8zOzqLQeG4c8LHYyFKWS7vBhzJySrR1NKTo+edffjiazN648avidA2o5cPOEosPM0gdrSgHdbKhjjttJJAfuHNPGUrSEETC6B0tsoGjrK2sOC6f7/ixCmh+cUMT4fJh5zO8rR+N0oONQY41G2b96gI4dPgYfLflRwShvuU8Ey2ZqEnkhl8N39zvHc2P8vk8YLM1gN1hQyOwqeulpQPOoAKUZkeNRoZTAoNipOQvNoWPsaX+8/r1Hw2Jc4grTztt9PytW3+IatQlJcUX4sey6BFGrybm09pR3saz4BXwUYpZzzhApYaMQu0pmXqChhQhuCoRXFFTWcrKDtwBaRhQewKi3G4v9OlVAlPOGgvTJp0BvUqLwOnyyIAk4BiMRrmz1WA0KEv4by3+VMTw6VgN9Q1QU1kFLqcL4mdESwgGB0yedCZMmzIB5lxxCXTvng9OtyfuuSLAo7pTyhz6Y1EXQQhCfX0t1NfVyhI3wUxtvwp8nFYA6nS802g0uFV1bnK+sA4xGXf48KGeMLiKYvooyJIMhfujg89TpJH5DrRT7YiKbNXEZsjEA1Jp9MRq06efUxZtfUVFZV9IQznhgeiRTeob7HD0WBUcOXYcbI0O0Ot52UezoN8lBAXwB/wQDASVJQA+vw84lGtFxSVgzjJDSIjvvNNMxgRckp/xOxQYMJoMcODgYXCgJN6+fQ84HC4w6PWapWbkO31GW8ht0+sN8hJm+oSktkF1bTZlXJ8Ww2wdGRVUEiwn1r4oJ+Xoo8ViiZmIbLPZOVQQI6Kt15LdEr4uXbsCERF/GMFXqRF8KTf+fv1OiTp5sNZO+mTIzpbSAtmM/Kr3PvpcNki/PwiW7CwEVTa88crr8OXGD5EPLE3STQ7miyEwmPUwbORQmPWb30I++kz16KMlmrER09ByrLBt+244fP9q8Hp8IKAURhkky5S2WhRbQwOYEETEyLwp9QG0QCDQXRUxdSUyMZEafMhSTcepr2+IyXx5eblVipw7GKduNM3g0IgveSL4XHGzW0wmEz3PDkUBkeGPatkO65rygAc+o7QP24oLPgKcAdnP5w833PRdbzBAo80O77/9LwiIFPAiiXliMO/IkZ1Qtqcc7lm2RGZAvy+5c7Sa0QBIfhJbmpAJxShzCf74/Q+wZ88eeQ6QGTNmgNWUlug1p/Jb0E45zVMHIkuGVAESme0WL76978qVq2NqeavVelSRg/vjG7RvSIwoX9zsFkotQ0Y/1JEbhPtr8hndbnch/AwKG02uUcidlrAkY2RDtlqssrrKz+kF48aeB2NOnQJjRk+F038xHSwm8qMtUHZgC7zz+luQn18AyRyNHTmW2Wwi+UOBiajbHjl8CI4dOwJVlcfB7XKm5UYiiAKtgMho3C+I4LGp/w5LL99Yiu7GbIzMpsNKIGR3fIP2DGzrd/QFzQ0NtrgZKxZLdqCjL1kxGAyamBNlcEGqn9fhw0eujLZOmTUt/cwXLeAhBy9kP8gPvfr1gj+t+B9otDfK7JNtscCeXbvgwaXLweZwwo4ftuHDdskMFUphEiedu60orNvrARbdDAtK1VQnDKjqkq2KYBLlhxIAriptLyxXkakGxdsvKytrlyIJt5HBxMpSQTZpszvB7/cPRp8wbig7klrWMebTHUAAKsGs6AWvI6VZLjSN4Nq1L4+Mtn7AgP6N6ZhKol39ByICiroJHI0OvJEBsObkwil9+yNThuVdUAjIoEv13JPRuj88Ph+EJBEanU787k0L+NQ+HxpZLcsygQSAy6lkZzclAhk34oc+lPzCSRrmU1CQH7OVcTrbHq8XCAQHaRnKhMznSoKfVZabmxNXjmtJ8u5I2bx568exOtuHDh38aafJTi0SkCKaFMwQkFle/t+/w58W3Q419ZWy2jpzwlly9go5+p1duvRLApobEaG1z4fSK+a7/rp1y5NQru6J/J2f3y0mOOx2e7cojYamPr7s7KwOj8LERsKH4ItrFA6HU0czpCXzHtNgWnoZSs+epcENGz6J2bCVlhav7EKysy0hCtCjuAieWPVX+OD9V2Q3x8R2B68YlPM2jSaT3J1Asi/VDNgVSiufj0kAeAEEUV1r2YlMFXNah8LCAnrdc0MzGLvRMbpF276+vsESJRBziqZgl9lclYz7lJ2dTVIkZgSMXo+N0pR81O87YJ4tyooV2l7nR/1/uO0X6bCZDqWtUDpUae+eoOPNMvi8YiVanQleXPsEPLfmbzI4GfanDzyFsXJVyoBP8N6GVP6i3HFus9m6xdohLy/X1UoWxuxDQ/DpaehQ69+9Xp/W7JbaZNwnLfKVZHAwKPRN9zMkv3nMmFFXp+t8HZqxura6BiZNmwz9BgyE6qoK2Ld7H3zw3ruy2Hv9n89AcWkxTD53qpxClqz0tK5a0HfKU/k2NQjARPqqOBVw9WGZ2BhTduXm5ta1koWHY8vORgb9yDH49bNWgRhNEycZDNr66DTIV2LruIDHhn1gup/hlVdevjBdrNdh5pP1eaMDSnsVw8SpU+CWOxbCjQsWAMeE+4Zf/vsL8ggJ6qD9GcjOJvbied6R4Nt/pNY+X01NrSFOK90iqyUrK2tnPD/d7w8Mbf271uwWlMaHknGfsJ6aUswQfGljPmK8m266fkFH3teedvBFfDmnwyknSh/YVwYzZl0MU6ZdEJY69sOwZdNmeYxgF3/RUDLA1wQ2URR5rbmdtJ9er6tRyU5HWHbamdhGbD7QChx7NRj0oBODGw5NqVRYx/Jk3CetIyM8Hm/PdDw38vFuvPG6vukGXlKYTw1E6ndzIRDHnTVO8alFqDxepYD0p40+NOxCFcsYFb8vPuVJEqseeEuzv919922j4/tgpoMtjdrwY7x9UHq2OC4lW5eXH9YIvhbZLazWBAqKeIdU84sYDPoaLfth45MS2TlkyCAvzVY2Z85v377jjgUTN2z4ZGC6p4/osM8XDYB0s7OySXaS6+KTk69paBKkMeJJfYw6g6EpYTodJRgMmlUAciUyrEj9ui7y+dB/7IO+kYQGL7WxLc0WLpnNpm/Uvy9b9kD5qFEjXOXlh7LQ5zxhP5pTlN4B2Pr33/zmkiX07gU8pj9K3Qx4vFo8/oFk3Kfu3QufmDfv6ohSEKM8P2tOTs7G9es/ihd2SLjs2bNPXtozW1lb4wQlydk1wEd9fzl5uVC+nxrJ8HxE3fK7Acul9yUKBLig39dCGqe6DBs2ZG7//v1G0vAZiyX7A/Qj8m+99eaPoa0k2OaiQ8YiKxBx2020LzLD9wi6I/Pn/3EwKglXGw0cSVph+fKHTohuzpp1USkabiHu52njnljwuPY33nin6TflzUHL2iEdt2J9L6WhU7EGDisNRQhZ+kdVI0F5qAshU9oHPrJnlmObIpiRsX69+vSCmqpqeH8dPWACnAkGDB4AXo9H+4PlO963mpeXJ3eDUL3oMxmlxRSJSFSs3gOszo+sHm5YHnvsIZpGXT2VOrU+ifhJr7T6O2aydHYbt2nlyvsc0DwLW+tSGW2/RAuehxqFNxPZp73ndTqdGfCpC8fr0MC7yePfyM/jEHghGvW+fSc8vXo1VFUR84Vg3LjxMHzUSKg+XpnWi6KE5ICSVkYDfVNRRMEADE3TQg2/9PPoy8yUTgJf2H8KTwd4tPwoLL3rT01JyzzPgcvhhp27qOF3ycCzZBfB1dddI7NeKEoCdKpKSUmJXDer1Qq9e/dO/gkoPhLiQQrpkP0CIGXAlympAp8sMxE8jXZ6kZ4f6mxHoe7r6P73wMGnwo0LFkG3wgKZ9Tg+ve/gnDp1qiw35dH3FgsEQynI8ETGE4PEfkKG/TIldeDz+fyQk5sD5/3yfPh206fAsyTlIkwmyVP4sbwBSnp2h5FjRsPUc84HvYGH6sqqtANPLiwHpqywkxEQUjS6gthPirCfP8N+mZIa8IUEgYa4wH9eNQdm/vpilJGCyqAlefpMHv3AnJxcOam6rrYGbDZfUqeR6JoF2U/QI/sFMuyXKe0FnyRLSwIOjUQItSHTwpFDL5jM5ig+oQhOpwPEULhPj1LK2opBJzYHqCTPOEZ10imj6jUTkzxzGRPz+wl14/nE+gWJ/URiP32G/TKlveBj5WkZbPUN4DUaZJmZMkVIkdGQ0ASE2IWDQDAEDQ314HQ4IJX95cTSNG8nyybK1gr78Rn2y5TEwacn8Ekig3KxVu4oT/27Ghj0BTngaZ4YmvhW4UiG0NasZnn6k+pSVVlBqVFKkkxqjDvSV8lxPHA6rvWUhlxc9hOI/ahvkctYVaZoAx+anEvH8GB3NsgzlA0fOUKeIiLVWVnENDTDWUNtfVj20qTskiSE5BNLAkKAYUGHdWqUpwnsUdwjnKqW0kYB5AARpcPRaA2mGXO+2JgXQQzSS1VCyIAC7s9mLCtT4tubiS2+heHgEX/QAxZLLgwZPghCYggNKLXo43U8uJxu2L+7LOzbYSWQfOl9B1VEJujrvYqAvMwv+GmUNhQWF8iDLFPdKOiwXo0NjVBdWQM6Xp65r1YKQX8Iv4csBnWysuzkTG5guVDG/0tS+SlnuDBGXZEBzWQrCq5h7qBLsTEGUv/eZlFWc3rIlSOlyB3zUGg+Q24TK9KLU6QeksTuQ7/Q6glSelogDXUCRWrS+/mywiM1JGkahODfWigXoQec3gec0Zthvwz4NIDP2AOYEJONlvMI/jkDwm+zBEj9GCCW5CV+HsAzPYZE8XdQ3CxWmQwXwUeMQ5NvTMDFDJG3Xaa8XpThL1Ey8H14svXa/UYWWS8InMGTCbxkwBe3/L8AAwByuX7ish+YYQAAAABJRU5ErkJggg==" ></image></svg>
                        </div>
                        <ul>
                            <li class="tab" @click="tabsClick('screen','bigScreen')" :class="{active:sourceType=='screen'}">
                                <i class="ivu-icon ivu-icon-md-desktop" style="font-size: 15px"></i><span style="margin-left: 8px">数据大屏</span>
                            </li>
                            <li class="tab" @click="tabsClick('drag','default')" :class="{active:sourceType=='drag'}">
                                <i class="ivu-icon ivu-icon-md-stats"  style="font-size: 15px"></i><span style="margin-left: 8px">仪表盘</span>
                            </li>
                        </ul>
                    </div>
                    <div class="jimu-logout">
                        <#if request.session?? && request.session.getAttribute('switchJimuDrag')?? && request.session.getAttribute('switchJimuDrag') == 'true'>
                            <a class="jimu-logout-a" href="${base}${customPrePath}/jmreport/list?token=${token}">
                                <svg t="1730359587355" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9223" width="20" height="20"><path d="M743.6 202.51h162.66v83.37H743.6z" fill="#F3C70C" p-id="9224"></path><path d="M1023.31 787.76q-1-309.85 0-620.19c-1.44-20.23 0-42.64-12-60.23-17.08-12-38.61-11.2-58.34-12H604.05V0h-68.93C356.82 32.29 178.41 63.61 0 95.41v833.78C177.33 961 354.78 991.47 532.59 1024h72.18V918.23h361.52c19.37-0.85 48.48-1.45 53.05-26.27 7.1-34.09 3.97-69.51 3.97-104.2z m-681.76-89C321.82 649 297.75 601 283.56 549c-15.76 48.17-38.38 94.07-56.56 141.42-25.39 0-50.89-1.45-76.28-2.53 29.84-60.24 58.71-120.47 89.51-179.87-26.23-61.31-54.84-121.43-81.79-182.51l76.64-4.46c17.32 46.63 36.09 92.53 50.52 140.35 16.12-50.72 39.22-98.3 58.59-147.21q39.58-2.9 79-4.94-46.56 97.7-93.71 195.28c31.88 66.62 64.6 132.52 96.24 199.62z m646 182.75h-383.5V810h93v-83.32h-93v-48.19h93v-82.88h-93V548h93v-83.47h-93v-48.18h93v-82.77h-93v-48.19h93v-82.88h-93v-71.44h383.53z" fill="#F3C70C" p-id="9225"></path><path d="M743.6 333.58h162.66V417H743.6z m0 131h162.66V548H743.6z m0 131.08h162.66V679H743.6z m0 131.07h162.66V810H743.6z" fill="#F3C70C" p-id="9226"></path></svg>
                                <span style="margin-left: 5px">进入报表工作台</span>
                            </a>
                        </#if>
                        <#if request.session?? && request.session.getAttribute('loginFrom')?? && request.session.getAttribute('loginFrom') == 'jimu_example'>
                            <a class="jimu-logout-a" style="margin-left: 20px"  href="${base}${customPrePath}/logout">
                                <i class="ivu-icon ivu-icon-ios-power" style="font-size: 20px"></i>
                                <span style="margin-left: 5px">退出登录</span>
                            </a>
                        </#if>
                    </div>
                </div>
            </Header>
            <Layout>
                <Sider class="left-slider" breakpoint="md" v-model="isCollapsed">
                    <j-left-category-tree ref="lctRef" @ok="enterSearchClick" @reload="reloadList" @type-change="typeChange"></j-left-category-tree>
                    <div slot="trigger"></div>
                    <div><Divider /></div>
                    <div class="recycleBin" :style="{backgroundColor: izDictMenu?'#D8E8FC':'#fff'}" @click="showDictList">
                        <i class="ivu-icon ivu-icon-md-bookmarks"  style="font-size: 16px"></i><span style="margin-left: 5px">字典配置</span>
                    </div>
                    <div class="recycleBin" :style="{backgroundColor: delFlag?'#D8E8FC':'#fff'}" @click="showDeleteList">
                        <i class="ivu-icon ivu-icon-md-trash"  style="font-size: 16px"></i><span style="margin-left: 5px">回收站</span>
                    </div>
                </Sider>
                <div style="width: calc(100% - 200px);" class="right-bg-color" :style="dynamicBgColor">
                    <Spin fix size="large" v-if="spinShow">
                        <Icon type="ios-loading" size=18 class="demo-spin-icon-load"></Icon>
                        <div>加载中...</div>
                    </Spin>
                    <#--仪表盘tab下的内容-->
                    <div v-if="!izDictMenu" class="tab-content right-bg-color" :style="dynamicBgColor">
                        <div class="custom-breadcrumb" style="display: flex;justify-content: space-between;margin:  14px;">
                            <div style="display: flex;align-items: center">
                                <i-button type="primary" @click="handleClearRecovery" v-if="delFlag">
                                    <i class="ivu-icon ivu-icon-md-trash" style="font-size: 14px;margin-right: 5px"></i>清空回收站
                                </i-button>
                            </div>
                            <div class="page">
                                <Page style="margin-right: 20px;" :style="dynamicBgColor" class="right-bg-color" :total="page.total"
                                      show-total
                                      show-elevator
                                      :page-size="page.size"
                                      show-sizer
                                      @on-change="handleCurrentChange"
                                      @on-page-size-change="handleSizeChange"
                                      size="small">
                                </Page>

                                <i-select
                                        transfer="true"
                                        v-model="previewModel"
                                        size="small"
                                        @on-change="previewChange"
                                        style="width: 78px;text-align: center;margin-left: 5px">
                                    <i-option value="view" style="font-size: 10px">视图</i-option>
                                    <i-option value="list" style="font-size: 10px">列表</i-option>
                                </i-select>
                            </div>
                        </div>
                        <div style="overflow: auto; height: calc(100vh - 200px);">
                            <#--常规模版-->
                            <template v-if="tabpan == 'name1' && !delFlag">
                                <div style="display: flex;flex-wrap: wrap;" v-if="previewModel =='view'">
                                    <div class="excel-view-item excel-list-add">
                                        <a @click="createData">
                                            <i class="ivu-icon ivu-icon-md-add" style="font-size:20px; padding-bottom: 5px;"></i>
                                            <p style="letter-spacing: 2px;font-size: 14px;">新建</p>
                                        </a>
                                    </div>
                                    <!-- 循环开始 &ndash;&gt;-->
                                    <div
                                            v-for="(item,index) in dataSource"
                                            :key="index"
                                            class="excel-view-item"
                                            @mouseover="item.editable=true"
                                            @mouseout="item.editable=false">

                                        <!-- 保护码 &ndash;&gt;-->
                                        <span class="lock-to-right" v-if="item.protectionCode">
                                   <i class="ivu-icon ivu-icon-md-lock" style="font-size: 16px"></i>
                                </span>

                                        <!-- 缩略图 &ndash;&gt;-->
                                        <div class="thumb">
                                            <img :src="getThumbSrc(item)"/>
                                            <div class="excel-edit-container" v-show="item.editable">
                                                <a :href="getDragEditUrl(item)" target="_blank">
                                                    设计
                                                </a>
                                            </div>
                                        </div>

                                        <!-- 底部 &ndash;&gt;-->
                                        <div class="item-footer">
                                            <Tooltip :content="item.name" placement="top-start" :transfer="true">
                                                <template slot="content">
                                                    <span class="tooltip-footer-font-size">{{item.name}}</span>
                                                </template>
                                                <div class="item-name">
                                                    {{ item.name }}
                                                </div>
                                            </Tooltip>
                                            <div style="display:flex">
                                                <a class="opt-show" :href="getDragViewUrl(item)" target="_blank">
                                                    <Tooltip content="预览" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-eye-outline fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" @click="handleEdit(item)">
                                                    <Tooltip content="编辑" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-md-create fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" v-show="userMessage" @click="setTemplate(item,1)">
                                                    <Tooltip content="设为模版" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-star-outline fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" @click="handleDelete(item)">
                                                    <Tooltip content="删除" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-trash fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" @click="handleCopy(item)">
                                                    <Tooltip content="复制" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-browsers fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" @click="handleShare(item)">
                                                    <Tooltip content="分享" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-share-alt fs12"></i>
                                                    </Tooltip>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- 循环结束 &ndash;&gt;-->
                                </div>
                                <div v-else style="padding: 10px 10px">
                                    <i-button style="margin-bottom: 8px" type="primary" @click="createData">
                                        <Icon type="md-add"></Icon><span style="margin-left: 5px">新增</span>
                                    </i-button>
                                    <i-table size="small" border :columns="listColumns" :data="dataSource">
                                        <template slot-scope="{ row, index }" slot="action">
                                            <template>
                                                <a class="opt-list-show" :href="getDragViewUrl(row)" target="_blank">
                                                    <Tooltip transfer="true" content="预览" placement="top">
                                                        <i class="ivu-icon ivu-icon-ios-eye-outline fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-list-show" :href="getDragEditUrl(row)" target="_blank">
                                                    <Tooltip transfer="true" content="编辑" placement="top">
                                                        <i class="ivu-icon ivu-icon-md-create fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-list-show" v-show="userMessage" @click="setTemplate(row,1)">
                                                    <Tooltip transfer="true" content="设为模版" placement="top">
                                                        <i class="ivu-icon ivu-icon-ios-star-outline fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-list-show" @click="handleDelete(row)">
                                                    <Tooltip transfer="true" content="删除" placement="top">
                                                        <i class="ivu-icon ivu-icon-ios-trash fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-list-show" @click="handleCopy(row)">
                                                    <Tooltip transfer="true" content="复制" placement="top">
                                                        <i class="ivu-icon ivu-icon-ios-browsers fs12"></i>
                                                    </Tooltip>
                                                </a>
                                            </template>
                                        </template>
                                    </i-table>
                                </div>
                            </template>
                            <#--模版案例-->
                            <template v-else-if="tabpan !== 'name1' && !delFlag">
                                <div style="display: flex;flex-wrap: wrap;" v-if="previewModel =='view'">

                                    <!-- 循环开始 &ndash;&gt;-->
                                    <div
                                            v-for="(item,index) in dataSource"
                                            :key="index"
                                            class="excel-view-item"
                                            @mouseover="item.editable=true"
                                            @mouseout="item.editable=false">
                                        <!-- 保护码 &ndash;&gt;-->
                                        <span class="lock-to-right" v-if="item.protectionCode">
                                   <i class="ivu-icon ivu-icon-md-lock" style="font-size: 16px"></i>
                                </span>

                                        <!-- 缩略图 &ndash;&gt;-->
                                        <div class="thumb">
                                            <img :src="getThumbSrc(item)"/>
                                            <div class="excel-edit-container" v-show="item.editable">
                                                <a v-show="userMessage" :href="getDragEditUrl(item)" target="_blank">
                                                    设计
                                                </a>
                                            </div>
                                        </div>

                                        <!-- 底部 &ndash;&gt;-->
                                        <div class="item-footer">
                                            <Tooltip placement="top-start" transfer>
                                                <template slot="content">
                                                    <span class="tooltip-footer-font-size">{{item.name}}</span>
                                                </template>
                                                <div class="item-name">
                                                    {{ item.name }}
                                                </div>
                                            </Tooltip>
                                            <div style="margin-left: 8%;">
                                                <a class="opt-show" :href="getDragViewUrl(item)" target="_blank">
                                                    <Tooltip content="预览" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-eye-outline fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" v-show="userMessage" @click="setTemplate(item,0)">
                                                    <Tooltip content="取消模版" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-star fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" @click="handleCopy(item)">
                                                    <Tooltip content="复制" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-browsers fs12"></i>
                                                    </Tooltip>
                                                </a>
                                                <a class="opt-show" @click="handleShare(item)">
                                                    <Tooltip content="分享" placement="top" class="tooltip-footer-font-size">
                                                        <i class="ivu-icon ivu-icon-ios-share-alt fs12"></i>
                                                    </Tooltip>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- 循环结束 &ndash;&gt;-->
                                </div>
                                <div v-else style="padding: 10px 10px">
                                    <i-table size="small" style="margin-top: 10px" border :columns="listColumns" :data="dataSource">
                                        <template slot-scope="{ row, index }" slot="action">
                                            <a class="opt-list-show" v-show="userMessage" :href="getDragEditUrl(row)" target="_blank">
                                                <Tooltip transfer="true" content="编辑" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-md-create fs12"></i>
                                                </Tooltip>
                                            </a>
                                            <a class="opt-list-show" :href="getDragViewUrl(row)" target="_blank">
                                                <Tooltip transfer="true" content="预览" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-ios-eye-outline fs12"></i>
                                                </Tooltip>
                                            </a>
                                            <a class="opt-list-show" v-show="userMessage" @click="setTemplate(row,0)">
                                                <Tooltip transfer="true" content="取消模版" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-ios-star fs12"></i>
                                                </Tooltip>
                                            </a>
                                            <a class="opt-list-show" @click="handleCopy(row)">
                                                <Tooltip transfer="true" content="复制" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-ios-browsers fs12"></i>
                                                </Tooltip>
                                            </a>
                                            <a class="opt-list-show" @click="handleShare(row)">
                                                <Tooltip transfer="true" content="分享" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-ios-share-alt fs12"></i>
                                                </Tooltip>
                                            </a>
                                        </template>
                                    </i-table>
                                </div>
                            </template>
                            <#--回收站列表-->
                            <template v-if="delFlag">
                                <div style="display: flex;flex-wrap: wrap;" v-if="previewModel =='view'">
                                    <template v-if="dataSource && dataSource.length>0">
                                        <!-- 循环开始 &ndash;&gt;-->
                                        <div
                                                v-for="(item,index) in dataSource"
                                                :key="index"
                                                class="excel-view-item">

                                            <!-- 缩略图 &ndash;&gt;-->
                                            <div class="thumb">
                                                <img :src="getRecycleThumbSrc(item)"/>
                                            </div>

                                            <!-- 底部 &ndash;&gt;-->
                                            <div class="item-footer">
                                                <Tooltip placement="top-start" transfer>
                                                    <template slot="content">
                                                        <span class="tooltip-footer-font-size">{{item.name}}</span>
                                                    </template>
                                                    <div class="item-name">
                                                        {{ item.name }}
                                                    </div>
                                                </Tooltip>
                                                <div style="margin-left: 14%;">
                                                    <a class="opt-show" @click="handlePhysicalDelete(item)" target="_blank">
                                                        <Tooltip content="彻底删除" placement="top" class="tooltip-footer-font-size">
                                                            <i class="ivu-icon ivu-icon-ios-trash fs12"></i>
                                                        </Tooltip>
                                                    </a>
                                                    <a class="opt-show"  @click="handleRecoveryDelete(item)">
                                                        <Tooltip content="还原" placement="top" class="tooltip-footer-font-size">
                                                            <i class="ivu-icon ivu-icon-md-repeat fs12"></i>
                                                        </Tooltip>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        <!-- 循环结束 &ndash;&gt;-->
                                    </template>
                                    <j-empty v-else style="margin-top: 50px;"/>
                                </div>
                                <div v-else style="padding: 10px 10px">
                                    <i-table size="small" style="margin-top: 10px" border :columns="recycleListColumns" :data="dataSource">
                                        <template slot-scope="{ row, index }" slot="name">
                                            <i v-if="['drag','screen'].includes(row.sourceType)"  class="ivu-icon ivu-icon-ios-folder" style="color: #ffce45;margin-right: 8px"></i>
                                            <i v-else-if="sourceType=='screen'" class="ivu-icon ivu-icon-md-desktop" style="color: #69b0ee;margin-right: 8px"></i>
                                            <i v-else class="ivu-icon ivu-icon-md-stats" style="color: #69b0ee;margin-right: 8px"></i>
                                            <span>{{row.name}}</span>
                                        </template>
                                        <template slot-scope="{ row, index }" slot="action">
                                            <a class="opt-list-show"  @click="handlePhysicalDelete(row)">
                                                <Tooltip transfer="true" content="彻底删除" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-ios-trash fs12"></i>
                                                </Tooltip>
                                            </a>
                                            <a class="opt-list-show" @click="handleRecoveryDelete(row)">
                                                <Tooltip transfer="true" content="还原" placement="top" class="tooltip-footer-font-size">
                                                    <i class="ivu-icon ivu-icon-md-repeat fs12"></i>
                                                </Tooltip>
                                            </a>
                                        </template>
                                    </i-table>
                                </div>
                            </template>
                        </div>
                    </div>
                    <#--字典下的内容-->
                    <j-data-dictionary v-if="izDictMenu" ref="jDictRef"></j-data-dictionary>
                    <#--广告位-->
                    <div class="layout-footer right-bg-color" :style="dynamicBgColor">
                        <div>
<#--                            <a class="spacing" @click="toWebsite">积木官网</a>-->
<#--                            <i class="ivu-icon ivu-icon-logo-github spacing" @click="openWindow('https://github.com/jeecgboot/JimuReport')"></i>-->
<#--                            <a class="spacing " @click="openWindow('https://help.jeecg.com/jimureport/readme.html')">文档</a>-->
                        </div>
<#--                        <div style="margin-top: 10px">Copyright &copy;2024 北京敲敲云科技 出品</div>-->
                    </div>
                </div>
            </Layout>
        </Layout>
        <#--右侧底部悬浮-->
        <j-hover-navigate></j-hover-navigate>
    </div>
    <#--分享弹窗-->
    <j-share-modal ref="shareModal"></j-share-modal>
    <#--新版分享弹窗-->
    <j-create-share-modal ref="createShareModal"></j-create-share-modal>
    <j-drag-modal ref="dragModal" @ok="toDesign"></j-drag-modal>
    <j-password-modal ref="passwordModal" @ok="passOk"></j-password-modal>
</div>
<script>
    let BASE_URL = "${base}" + "${customPrePath}";

    let currentPage = new Vue({
        el: '#app',
        data: {
            isCollapsed: false,
            token: '',//token
            tenantId: '',//租户id
            name: '',
            designerObj: {},
            loading: true,
            showEdit: false,
            dataSource: [],
            modalTitle: "",
            page: { //分页参数
                page: 1,
                size: 10,
                total: 0,
            },
            changecode: "",
            changename: "",
            menuitem: "1",
            tabpan: "name1",
            userMessage: false,
            file: null,
            uploadHeader: {},
            actionUrl: "",
            previewModel: "view", //浏览方式
            pageType: "bigScreen", //查询类型
            sourceType: "screen",
            selectItem:{},
            listColumns: [
                {
                    title: '名称',
                    key: 'name',
                    align: 'center',
                },
                {
                    title: '创建时间',
                    key: 'createTime',
                    align: 'center',
                },
                {
                    title: '操作',
                    width: 240,
                    align: 'center',
                    slot: 'action',
                    fixed: 'right'
                }
            ],//列表的列
            recycleListColumns: [
                {
                    title: '名称',
                    align: 'left',
                    className: 'table-background',
                    slot: 'name',
                },
                {
                    title: '修改时间',
                    key: 'updateTime',
                    align: 'center',
                    className: 'table-background'
                },
                {
                    title: '操作',
                    width: 240,
                    align: 'center',
                    slot: 'action',
                    className: 'table-background',
                    fixed: 'right'
                }
            ],//列表的列

            delFlag:false,
            //字典配置
            izDictMenu:false,
            spinShow:false,
        },
        computed: {
            menuitemClasses: function () {
                return [
                    'menu-item',
                    this.isCollapsed ? 'collapsed-menu' : ''
                ]
            },
            dynamicBgColor: function () {
                return { 'background-color': this.delFlag?'#ffffff':'#f5f5f5' }
            }
        },
        created(){
            this.initCacheData();
        },
        mounted: function () {
            this.token = token;
            this.tenantId = tenantId;
            console.log("进入页面token--------------", this.token);
            this.uploadHeader = {"X-Access-Token": this.token};
            this.actionUrl = BASE_URL + "/jmreport/upload";
            console.log("tenantId--------------", tenantId);
            this.$nextTick(() => {
                this.dataSource = [];
                this.userInfo();
            });
            <#if !hasExternalImpl>
            this.$Message.warning("正在使用默认External扩展，正式版请务必自定义实现External扩展接口逻辑！")
            </#if>
        },
        methods: {
            initCacheData(){
                let cacheStr = localStorage.getItem("JM_DRAG_CACHE_INGO");
                if(cacheStr){
                    let cacheInfo = JSON.parse(cacheStr);
                    this.pageType = cacheInfo.pageType?cacheInfo.pageType:this.pageType;
                    this.sourceType = cacheInfo.sourceType?cacheInfo.sourceType:this.sourceType;
                    this.menuitem = cacheInfo.menuitem?cacheInfo.menuitem:this.menuitem;
                    this.previewModel = cacheInfo.previewModel?cacheInfo.previewModel:this.previewModel;
                }
            },
            handleSizeChange(val) {
                this.page.size = val;
                localStorage.setItem("JM_DRAG_PAGE_INGO",JSON.stringify(this.page))
                this.loadData();
            },
            handleCurrentChange(val) {
                this.page.page = val;
                localStorage.setItem("JM_DRAG_PAGE_INGO",JSON.stringify(this.page))
                this.loadData();
            },
            previewChange(e){
                let cacheInfo = {pageType: this.pageType, sourceType: this.sourceType,menuitem:this.menuitem,previewModel:this.previewModel}
                localStorage.setItem("JM_DRAG_CACHE_INGO",JSON.stringify(cacheInfo))
            },
            openWindow: function (url) {
                window.open(url,'_blank');
            },
            toWebsite: function () {
                window.open("http://jimureport.com/",'_blank');
            },
            //查询用户信息并加载数据
            userInfo: function () {
                let that = this;
                $Http.get({
                    url: api.getLoginUser,
                    data: {
                        token: that.token
                    },
                    success: (res) => {
                        if (res.username) {
                            //admin用戶可以收藏模版
                            that.userMessage = (res.username == "admin");
                            //[admin,lowdeveloper]角色可以添加下级
                            that.$refs.lctRef.hasAuth = res.roles.indexOf("admin") !==-1 || res.roles.indexOf("lowdeveloper") !==-1;
                            //当前拥有的角色
                            that.$refs.lctRef.authArray = res.roles;
                        }
                        that.$nextTick(() => {
                            that.loadData();
                        });
                    },
                    error: (err) => {
                        console.error(err);
                    }
                }, that)
            },
            toDesign({type,id,style}){
                if(type=='2'){
                    let url = this.getDragEditUrl({id,style})
                    this.openWindow(url)
                }
                this.reloadList()
            },
            reloadList(type){
                this.delFlag = false;
                this.izDictMenu = false;
                this.page = {page: 1, size: 10, total: 0};
                if(type){
                    this.tabpan = type;
                }
                this.loadData()
            },
            styleChange(e){
                this.delFlag = false;
                this.izDictMenu = false;
                this.page = {page: 1, size: 10, total: 0};
                this.loadData()
            },
            typeChange(type){
                let cacheInfo = {pageType: this.pageType, sourceType: this.sourceType,menuitem:type,previewModel:this.previewModel}
                localStorage.setItem("JM_DRAG_CACHE_INGO",JSON.stringify(cacheInfo))
                this.delFlag = false;
                this.izDictMenu = false;
                this.page = {page: 1, size: 10, total: 0};
                this.tabpan = "name1";
                this.menuitem = type;
                this.loadData()
            },
            showDictList(){
                this.izDictMenu = true;
                this.delFlag = false;
            },
            showDeleteList(){
                this.delFlag = true;
                this.izDictMenu = false;
                this.tabpan = "name1";
                this.$refs.lctRef.clearSelected();
                this.page.page = 1;
                this.loadRecycleData()
            },
            resetParam(){
                this.queryParam={}
                this.loadData(1)
            },
            //加载数据
            loadData: function (name) {
                let that = this;
                let cachePageInfo = localStorage.getItem("JM_DRAG_PAGE_INGO");
                if(cachePageInfo){
                    that.page.size = JSON.parse(cachePageInfo).size || 10;
                }
                if (name != null && name != "") {
                    that.tabpan = name;
                    that.page = {page: 1, size: 10, total: 0,};
                }
                //查询报表名称加trim
                if (that.name) {
                    that.name = that.name.trim();
                }
                let url = "";
                that.dataSource = [];
                const data = {
                    pageNo: that.page.page,
                    pageSize: that.page.size,
                    izTemplate: that.tabpan == "name1" ? "0" : "1",
                    style: that.pageType,
                    name: that.name
                };
                if (that.tabpan == "name1") {
                    //上级分类id(搜索时，暂时默认全局查询)
                    if(!that.name && that.menuitem && that.menuitem != '0'){
                        data.type = that.menuitem;
                    }
                    url = api.queryPageList
                } else {
                    url = api.queryTemplateList
                }
                //回收站的列表
                if(that.delFlag){
                    data.delFlag = 1;
                    data.type = null;
                }
                $Http.get({
                    url: url,
                    data: data,
                    success: (res) => {
                        that.spinShow = false;
                        let records = res.records;
                        records.forEach(item => {
                            item['editable'] = false
                        })
                        that.dataSource = res.records || [];
                        that.page.total = res.total;
                    },
                    error: (err) => {
                        that.spinShow = false;
                        console.error(err);
                    }
                }, that)
            },
            //加载回收站数据
            loadRecycleData: function (name) {
                let that = this;
                let cachePageInfo = localStorage.getItem("JM_DRAG_PAGE_INGO");
                if(cachePageInfo){
                    that.page.size = JSON.parse(cachePageInfo).size || 10;
                }
                //查询报表名称加trim
                if (that.name) {
                    that.name = that.name.trim();
                }
                that.dataSource = [];
                $Http.get({
                    url: api.queryRecycleList,
                    data: {
                        pageNo: that.page.page,
                        pageSize: that.page.size,
                        name: that.name,
                        sourceType: that.sourceType,
                        style:that.pageType
                    },
                    success: (res) => {
                        that.dataSource = res.records || [];
                        that.page.total = res.total;
                    },
                    error: (err) => {
                        console.error(err);
                    }
                }, that)
            },
            createData(){
                if(this.pageType == 'bigScreen'){
                    this.createScreen();
                }else{
                    this.createDrag()
                }
            },
            //新建仪表盘
            createDrag: function () {
                this.$refs.dragModal.show({
                    type: this.menuitem,
                    designType: 100,
                    theme: 'default',
                    style: 'default'
                },this.sourceType)
            },
            //新建数据大屏
            createScreen: function () {
                this.$refs.dragModal.show({
                    type: this.menuitem,
                    designType: 100,
                    theme: 'dark',
                    style: 'bigScreen',
                    backgroundImage:"/img/bg/bg4.png"
                },this.sourceType)
            },
            //编辑仪表盘
            handleEdit: function (item) {
                if(item.protectionCode){
                    this.$refs.passwordModal.show({...item},'edit')
                }else {
                    this.$refs.dragModal.show({...item,type: this.menuitem},this.sourceType)
                }
            },
            passOk: function (item,type) {
                if(type == 'edit'){
                    this.$refs.dragModal.show({...item,type: this.menuitem},this.sourceType)
                }else{
                    $Http.confirm({
                        title: '删除仪表盘',
                        content: '是否确认删除?',
                        url: api.deleteDrag,
                        data: {
                            id: item.id,
                            token: this.token
                        },
                        success: (result) => {
                            this.loadData();
                        }
                    }, this);
                }
            },
            //分享仪表盘
            handleShare: function (item) {
                // let protocol = window.location.protocol;
                // let host = window.location.host;
                // let url = protocol+"//"+host+BASE_URL+"/drag/share/view/"+item.id;
                $Http.get({
                    url: api.getShareByPageId,
                    data: {
                        id:item.id
                    },
                    success: (res) => {
                        this.$refs.createShareModal.show(Object.assign({dragId:item.id},res))
                    },
                    error: (err) => {
                        console.error(err);
                    }
                })
            },
            /**
             * 为路径拼接token
             * @param url 需要拼接的路径
             * @return 拼接后的token
             */
            splicingToken(url) {
                if (this.token && "null" != this.token) {
                    url = this.splicingUrl("token", this.token, url);
                }
                if (this.tenantId && "null" !== this.tenantId) {
                    url = this.splicingUrl("tenantId", this.tenantId, url);
                }
                return url;
            },
            /**
             * 拼接路径
             * @param name
             * @param value
             * @param url
             */
            splicingUrl(name, value, url) {
                if (url.indexOf("?") !== -1) {
                    url = url + "&" + name + "=" + value;
                } else {
                    url = url + "?" + name + "=" + value;
                }
                return url;
            },
            //删除报表
            handleDelete: function (item) {
                if(item.protectionCode){
                    this.$refs.passwordModal.show({...item},'del')
                }else {
                    $Http.confirm({
                        title: '删除仪表盘',
                        content: '是否确认删除?',
                        url: api.deleteDrag,
                        data: {
                            id: item.id,
                            token: this.token
                        },
                        success: (result) => {
                            this.loadData();
                        }
                    }, this);
                }
            },
            //彻底删除仪表盘
            handlePhysicalDelete: function (item) {
                if(['drag','screen'].includes(item.sourceType)){
                    const physicalDelete=(categoryNum,dragNum)=>{
                        let type = this.sourceType =='screen'?'大屏':'仪表盘';
                        $Http.confirm({
                            title: '彻底删除文件夹',
                            content: '该文件夹下包含 '+categoryNum+'个子目录和 '+dragNum+' 个'+type+'，是否确认删除?',
                            url: api.physicalDeleteCategory,
                            data: {
                                id: item.id,
                                token: this.token
                            },
                            success: (result) => {
                                this.loadRecycleData();
                            }
                        }, this);
                    }
                    $Http.get({
                        url: api.queryCountById,
                        params: {
                            id: item.id,
                            token: this.token
                        },
                        success: (res) => {
                            physicalDelete(res.categoryNum,res.dragNum);
                        }
                    })
                }else{
                    $Http.confirm({
                        title: '彻底删除仪表盘',
                        content: '彻底删除后，将无法恢复，请谨慎操作!',
                        url: api.physicalDeleteDrag,
                        data: {
                            id: item.id,
                            token: this.token
                        },
                        success: (result) => {
                            this.loadRecycleData();
                        }
                    }, this);
                }
            },
            //清除回收站仪表盘
            handleClearRecovery: function () {
                const clearRecovery=()=>{
                    let type = this.sourceType =='screen'?'大屏':'仪表盘';
                    $Http.confirm({
                        title: '清空回收站',
                        content: '回收站中的文件夹和所有'+type+'数据都将彻底删除，是否确认清空?',
                        url: api.clearRecovery,
                        data: JSON.stringify({
                            dragType: this.pageType,
                            sourceType: this.sourceType
                        }),
                        contentType: 'json',
                        method: 'post',
                        success: (result) => {
                            this.loadRecycleData();
                        }
                    }, this);
                }
                $Http.get({
                    url: api.queryRecycleCount,
                    params: {
                        sourceType: this.sourceType
                    },
                    success: (res) => {
                        if(res.categoryTotal && res.categoryTotal > 0){
                            this.$Message.warning("清空回收站操作，不允许有文件夹！");
                        }else{
                            clearRecovery()
                        }
                    }
                })
            },
            //还原仪表盘或目录
            handleRecoveryDelete: function (item) {
                if(['drag','screen'].includes(item.sourceType)){
                    $Http.confirm({
                        title: '还原',
                        content: '确认还原该文件夹吗?',
                        url: api.recoveryCategory,
                        method: 'post',
                        data: {
                            id: item.id,
                            token: this.token
                        },
                        success: (result) => {
                            this.loadRecycleData();
                            this.$refs.lctRef.loadTreeRoot();
                        }
                    }, this);
                }else{
                    let type = this.sourceType =='screen'?'大屏':'仪表盘';
                    $Http.confirm({
                        title: '还原',
                        content: '确认还原该'+type+'?',
                        url: api.recoveryDeleteDrag,
                        method: 'post',
                        data: {
                            id: item.id,
                            token: this.token
                        },
                        success: (result) => {
                            this.loadRecycleData();
                            this.$refs.lctRef.loadTreeRoot();
                        }
                    }, this);
                }
            },
            //复制模版
            handleCopy: function (item) {
                $Http.confirm({
                    title: '复制',
                    content: '是否确认复制?',
                    url: api.dragCopy,
                    method: 'get',
                    data: {
                        id: item.id,
                        token: this.token
                    },
                    success: (result) => {
                        this.loadData();
                    }
                }, this);
            },
            getDragEditUrl: function (item) {
                return this.splicingToken(api.index + "?pageId=" +item.id)+'&style='+item.style;
            },
            getDragViewUrl: function (item) {
                return this.splicingToken(api.shareView + "/" + item.id);
            },
            //数据大屏和仪表盘TAB切换 type：左侧目录类型   pageType：仪表盘类型
            tabsClick(type,pageType) {
                this.pageType = pageType;
                this.sourceType = type;
                this.name = "";
                this.$refs.lctRef.sourceType = type;
                this.$refs.lctRef.loadTreeRoot();
                let cacheInfo = {pageType: pageType, sourceType: type,menuitem:this.menuitem}
                localStorage.setItem("JM_DRAG_CACHE_INGO",JSON.stringify(cacheInfo))
                this.spinShow = true;
            },
            //回车搜索事件
            enterSearchClick(keyword) {
                this.name = keyword;
                this.loadData()
            },
            //设置取消模版
            setTemplate: function (item, status) {
                let content = (status == 1) ? '是否确认设置为模板?' : '是否确认取消模板?';
                let title = (status == 1) ? '设为模版' : '取消模板'
                $Http.confirm({
                    title: title,
                    content: content,
                    url: api.setTemplate,
                    contentType: 'json',
                    method: 'post',
                    data: {
                        id: item.id,
                        izTemplate: status,
                        token: this.token
                    },
                    success: (result) => {
                        this.loadData();
                    }
                }, this);
            },
            // 获取缩略图的预览地址
            getThumbSrc(item) {
                if (!item.coverUrl) {
                    if(item.style=='bigScreen'){
                        return `${base}${customPrePath}/drag/list/core/img/screen_cover.png`
                    }
                    return `${base}${customPrePath}/drag/list/core/img/drag_cover.png`
                } else {
                    if (item.coverUrl.indexOf('http') == 0) {
                        return item.coverUrl
                    } else {
                        return "${base}" + "${customPrePath}" + JM_VIEW_IMG_URL + "/" + item.coverUrl
                    }
                }
            },
            // 获取回收站的预览地址
            getRecycleThumbSrc(item){
                if (['drag','screen'].includes(item.sourceType)) {
                    return `${base}${customPrePath}/drag/list/core/img/solder_cover.png`;
                }else{
                    let img = this.sourceType=='screen'?'screen_cover.png':'drag_cover.png';
                    return `${base}${customPrePath}/drag/list/core/img/`+ img;
                }
            }
        }
    })
</script>
<#include "./common/tj.ftl">
</body>
<style>
    body{
        background: #ffffff
    }

    /** list页面样式 */
    .ivu-tabs-nav .ivu-tabs-tab{color: #000000}
    .ivu-tabs-nav .ivu-tabs-tab-active {color: #2d8cf0;}
    .ivu-tabs-bar {border-bottom-color:  rgba(131, 125, 125, 0.5);}

    .excel-list-add{
        height: 184px;
        width: 258px;
        border: 1px solid #00baff;
        font-size: 14px;
        color: #8eeeff;
        background-image: linear-gradient(-90deg, rgba(169,222,225, .39) 0, rgba(0, 174, 255, .19) 100%);
        box-shadow: 0 0 10px 0 rgba(55, 224, 255, .3);
        cursor: pointer;
    }
    .excel-list-add a{
        height: 100%;
        color: #00BFFF;
        flex-direction: column;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .excel-list-add a:hover{
        color:#2d8cf0;
    }
    .excel-view-item{
        position: relative;
        margin: 16px;
        display: flex;
        flex-direction: column;
        width: 229px;
        height: 162px;
        -webkit-box-shadow:0 0 6px #000000;
        box-shadow: 0 0 6px #000000;
        border-radius: 5px;
        overflow: hidden;
    }

    /*右上角锁标记*/
    .lock-to-right{
        z-index: 1;
        color: #fff;
        position: absolute;
        right: 0;
        top: 0;
    }

    .lock-to-right >i{
        position: relative;
        right: 5px;
        top: 2px;
        color: #db28289c;
    }

    .lock-to-right::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        border-style: solid;
        border-width: 0;
        z-index: -1
    }

    .excel-view-item:hover{
        box-shadow: 0 0 10px #000000;
        -webkit-box-shadow:0 0 10px #000000;
        animation: mymove .2s ;
        -webkit-animation: move .2s;
    }
    .excel-view-item .thumb {
        position: relative;
        height: calc(100% - 36px);
    }
    .excel-view-item .thumb img{
        width: 100%;height: 100%
    }
    .excel-view-item .item-footer{
        font-size: 12px;
        width: 100%;
        height: 36px;
        display: flex;
        align-items: center;
        position: absolute;
        bottom: 0;
        justify-content: space-between;
        background: #1d262e;
        box-sizing: border-box;
        padding: 0 10px;
        color: #bcc9d4;
    }
    .excel-view-item .item-name{
        width: 100px;
        padding: 0 5px;
        line-height: 28px;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        border: 1px solid transparent;
    }
    .opt-show{
        color: #bcc9d4;
    }
    .opt-list-show{
        color: #696969;
    }

    .excel-edit-container{
        position: absolute;
        top: 0;
        left: 0;
        /*background-color: rgba(29,38,46,0.5);*/
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .excel-edit-container a{
        display: inline-block;
        vertical-align: middle;
        height: 32px;
        line-height: 32px;
        padding: 0 30px;
        box-sizing: border-box;
        outline: 0;
        text-align: center;
        font-size: 14px;
        background-image: linear-gradient(-225deg, #00d3f1 0, #12b3ff 100%);
        color: #ffffff;
        border: none;
        transition: .3s ease;
        cursor: pointer;
    }
    <#--.aui-logo {-->
    <#--    display: block;-->
    <#--    height: 32px;-->
    <#--    width: 130px;-->
    <#--    background: url(`${base}/drag/list/core/img/jim_logo.png`) center no-repeat;-->
    <#--    background-size: contain;-->
    <#--    margin: 10px 35px;-->
    <#--    position: relative;-->
    <#--    top: 7px;-->
    <#--}-->
    .ivu-layout-sider-children{
        padding-top:0;
    }

    .ivu-modal-confirm-head-icon {
        font-size: 28px;
    }
    .ivu-modal-confirm-head-title {
        display: inline-block;
        vertical-align: middle;
        margin-left: 12px;
        font-size: 16px;
        color: #17233d;
        font-weight: 500;
    }
    .ivu-modal-confirm-body {
        padding: 15px 0 0 15px;
        font-size: 13px;
        color: #515a6e;
        position: relative;
        border-top: 1px solid #e8e8e8;
    }
    .ivu-page,
    .ivu-page-prev,
    .ivu-page-next,
    .ivu-select-selection,
    .ivu-select-dropdown,
    .ivu-page.mini .ivu-page-options-elevator input
    {
        background-color: #ffffff;
        color: #515a6e;
    }
    .page{
        display: flex;
        justify-content: center;
        -webkit-box-pack: center;
    }
    .ivu-page-item{
        background-color: #ffffff;
        border: 1px solid rgba(131, 125, 125, 0.5);
    }
    .ivu-page-item-active{
        background-color: white;
        border: 1px solid #409eff;
    }
    .ivu-page-item a{
        margin: 0 6px;
        text-decoration: none;
        color: #515a6e;
    }
    .ivu-page-next a, .ivu-page-prev a {
        font-size: 14px;
        color: #515a6e;
    }
    .ivu-spin-fix{
        background-color: rgba(131, 125, 125, 0.5);
    }
    .title{
        font-size: 20px;
        color: #000000;
        text-align: center;
        line-height: 60px;
        font-weight: 500;
    }
    .ivu-layout-sider {
        transition: all .2s ease-in-out;
        position: relative;
        background: #ffffff;
    }
    .ivu-layout {
        display: flex;
        -webkit-box-orient: vertical;
        -webkit-box-direction: normal;
        flex-direction: column;
        -webkit-box-flex: 1;
        flex: auto;
        background: #ffffff;
    }
    .ivu-menu-dark.ivu-menu-vertical .ivu-menu-opened .ivu-menu-submenu-title  {
        background: #ffffff;
    }
    .ivu-menu-dark.ivu-menu-vertical .ivu-menu-opened {
        background: #ffffff;
    }
    .ivu-upload-list{
        display: none;
    }
    .ivu-table-tip table tbody tr td{
        background-color: #ffffff;
        color: #000000;
    }
    .ivu-select-dropdown-list .ivu-select-item-focus{
        background: none !important;
    }
    /*列表底部tooltip字体大小*/
    .tooltip-footer-font-size .ivu-tooltip-inner{
        font-size: 12px;
    }
    .tooltip-footer-font-size{
        font-size: 12px;
    }

    .left-slider{
        width: 230px;
        flex: 0 0 230px;
        max-width: 230px;
        border-right: 1px solid #ccc;
        height: 100vh
    }

    .layout-footer{
        width: calc(100% - 200px);
        position: absolute;
        bottom: 10px;
        text-align: center;
        font-size: 15px;
        color: #ccc !important;
    }

    .spacing {
        cursor: pointer;
        color: #ccc !important;
        margin-right: 10px;
    }

    .spacing:last-child {
        margin-right: 0;
    }
    .recycleBin{
        padding: 10px;
        margin: 0 10px;
        cursor: pointer;
    }

    .recycleBin:hover{
        background-color: #D8E8FC !important;
    }
    .jimu-logout{
        display: flex;
        font-size: 14px;
        position: relative;
        right: 50px !important;
    }

    .jimu-logout-a{
        display: flex;
        align-items: center;
        color: #ffffff !important;
        font-size: 14px;
    }
    .layout{
        border: 0px solid #d7dde4;
        background: #f5f7f9;
        position: relative;
        border-radius: 4px;
        overflow: hidden;
        height: 100vh;
    }
    .jimu-logo{
        display: flex;
        align-items: center;
        cursor: pointer;
    }
    .jimu-tabs{
        display: flex;
        justify-content: space-between;
        position: absolute;
        top: 0px;
        width: 100%;
    }

    .tabs-header{
        display: flex;
    }
    .tabs-header ul {
        font-size: 15px;
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        cursor: pointer;
        height: 55px;
    }

    .tabs-header li.tab {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 10px;
        background-color: rgb(24, 144, 255);
        color: white;
        transition: background-color 0.3s;
    }

    .tabs-header li.tab.active {
        background-color: #007cff;
    }

    .tabs-header li.tab:hover {
        background-color: #007cff;
    }

    .tab-content {
        padding: 20px;
        border-top: none;
    }

    .fs12{
        font-size: 14px;
    }

    .header-bg-color{
       background-color: rgb(24, 144, 255);
    }

    .right-bg-color{
       background-color: #f5f5f5;
    }
</style>
</html>