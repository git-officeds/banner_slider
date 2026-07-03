<?php

/**
 * スライド設定
 * image : 画像ファイルのパス（images フォルダ内）。Lightbox表示時の拡大画像にも使用
 * url   : Lightbox内に表示する「もっと詳しく見る」ボタンの遷移先URL（空文字の場合はボタンを表示しない）
 * alt   : 画像の alt 属性値
 */
$slides = [
    [
        'image' => 'images/image01.jpg',
        'url'   => '',
        'alt'   => 'バナー1',
    ],
    [
        'image' => 'images/image02.jpg',
        'url'   => '#',
        'alt'   => 'バナー2',
    ],
    [
        'image' => 'images/image03.jpg',
        'url'   => '',
        'alt'   => 'バナー3',
    ],
    [
        'image' => 'images/image04.jpg',
        'url'   => '#',
        'alt'   => 'バナー4',
    ],
    [
        'image' => 'images/image05.jpg',
        'url'   => '',
        'alt'   => 'バナー5',
    ],
    [
        'image' => 'images/image06.jpg',
        'url'   => '#',
        'alt'   => 'バナー6',
    ],
];
?>


<div class="banner-slider">
    <div class="slider-viewport">
        <div class="slider-track">

            <?php foreach ($slides as $index => $slide): ?>
                <?php
                $image = htmlspecialchars($slide['image'], ENT_QUOTES, 'UTF-8');
                $alt   = htmlspecialchars($slide['alt'], ENT_QUOTES, 'UTF-8');
                $url   = htmlspecialchars($slide['url'], ENT_QUOTES, 'UTF-8');
                ?>
                <div class="slide">
                    <div
                        class="slide-link"
                        data-action="lightbox"
                        data-target="<?php echo $image; ?>"
                        <?php if ($slide['url'] !== ''): ?>
                        data-more-url="<?php echo $url; ?>"
                        <?php endif; ?>
                        role="button"
                        tabindex="0">
                        <img src="<?php echo $image; ?>" alt="<?php echo $alt; ?>" loading="lazy">
                    </div>
                </div>

            <?php endforeach; ?>
        </div>
    </div>

    <button type="button" class="slider-btn slider-btn--prev" aria-label="前のスライド">
        <span aria-hidden="true">&#10094;</span>
    </button>
    <button type="button" class="slider-btn slider-btn--next" aria-label="次のスライド">
        <span aria-hidden="true">&#10095;</span>
    </button>

    <div class="slider-indicators" role="tablist" aria-label="スライド選択"></div>
</div>

<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="拡大表示" aria-hidden="true">
    <div class="lightbox-backdrop"></div>
    <div class="lightbox-content">
        <img class="lightbox-image" src="" alt="">
        <a class="lightbox-more" href="#" target="_blank" rel="noopener noreferrer" hidden>もっと詳しく見る</a>
    </div>
    <button type="button" class="lightbox-close" aria-label="閉じる">
        <span aria-hidden="true">&times;</span>
    </button>
</div>