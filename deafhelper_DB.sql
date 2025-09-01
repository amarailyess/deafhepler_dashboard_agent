-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : dim. 24 août 2025 à 00:11
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `deafhelper`
--

-- --------------------------------------------------------

--
-- Structure de la table `service`
--

CREATE TABLE `service` (
  `id` int(11) NOT NULL,
  `label` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `video` varchar(255) DEFAULT NULL,
  `created_at` int(11) DEFAULT NULL,
  `updated_at` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `updated_by` int(11) DEFAULT NULL,
  `status` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `service`
--

INSERT INTO `service` (`id`, `label`, `description`, `image`, `video`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(7, 'استخراج بطاقة إعاقة', 'بطاقة الإعاقة هي وثيقة رسمية تصدر عن الجهة المختصة (مثل وزارة التضامن أو التأهيل) تثبت أن حاملها من ذوي الإعاقة، وتتيح له الحصول على حقوق ومزايا قانونية مثل:\r\nالرعاية الصحية المجانية أو المدعمة.\r\nالإعفاء من بعض الضرائب أو الرسوم.\r\nالتوظيف في نسبة ذوي الإعاقة في المؤسسات الحكومية.\r\nالدعم المادي أو الاجتماعي.\r\nتسهيلات في المواصلات أو الإسكان.', 'service_29520.jpeg', 'service_29520.mp4', 1755963314, 1755963314, 4, NULL, 1),
(8, 'تجديد بطاقة إعاقة', 'هو إجراء إعادة إصدار البطاقة بعد انتهاء صلاحيتها أو في حالة تحديث البيانات (مثل تغيير درجة الإعاقة، أو بيانات شخصية).\r\nمتى يتم التجديد؟\r\nعند انتهاء مدة صلاحية البطاقة (غالبًا كل 5 سنوات).\r\nفي حالة تغيّر حالة الإعاقة أو ظهور تحديثات في البيانات الطبية.\r\nعند فقدان البطاقة أو تلفها.', 'service_69168.jpeg', 'service_69168.mp4', 1755963454, 1755963454, 4, NULL, 1),
(9, 'استخراج بطاقة علاج مجانية أو بتعريفة منخفضة', 'بطاقة العلاج هي وثيقة رسمية تصدر من جهة حكومية أو تأمينية تتيح لحاملها الحصول على خدمات طبية مجانية أو مخفّضة داخل مستشفيات أو مراكز طبية تابعة لنظام معين مثل:\r\nالتأمين الصحي.\r\nالعلاج على نفقة الدولة.\r\nصندوق خاص بالعلاج (مثل للموظفين، النقابات، القوات المسلحة...)', 'service_88156.jpeg', 'service_88156.mp4', 1755963583, 1755963583, 4, NULL, 1),
(10, 'تجديد بطاقة علاج مجانية أو بتعريفة منخفضة', 'هو الإجراء الذي يتم عند انتهاء صلاحية بطاقة العلاج أو رغبة المستفيد في تحديث بياناته أو حالته الصحية.\r\nمتى يتم تجديدها؟\r\nعند انتهاء مدة البطاقة (غالبًا من سنة إلى 5 سنوات).\r\nإذا طرأ تغيير في جهة العمل أو بيانات الشخص.\r\nفي حال تلف البطاقة أو فقدانها', 'service_52514.jpeg', 'service_52514.mp4', 1755963689, 1755963689, 4, NULL, 1),
(11, 'إعانة مالية', 'الانتفاع بالإعانة المالية \r\nيعني حصول الفرد أو الأسرة على دعم مالي شهري أو دوري من الدولة أو جهة مسؤولة (مثل وزارة الشؤون الاجتماعية أو التضامن الاجتماعي)، وذلك لمساعدته على تلبية احتياجاته الأساسية، خاصة إذا كان من الفئات المستحقة مثل:\r\nذوي الإعاقة\r\nكبار السن\r\nالأرامل والمطلقات\r\nالأيتام\r\nالأسر ذات الدخل المحدود\r\nالعاطلين عن العمل أو غير القادرين على العمل', 'service_17262.jpeg', 'service_17262.mp4', 1755963775, 1755963775, 4, NULL, 1),
(12, 'الإنتفاع بالسكن الإجتماعي', 'الانتفاع بالسكن الاجتماعي \r\nيعني الحصول على وحدة سكنية مدعومة من الدولة أو جهة حكومية مخصّصة للفئات ذات الدخل المحدود أو الاحتياجات الخاصة، وتكون بأسعار مناسبة، وأحيانًا بأقساط طويلة الأجل.', 'service_86172.jpeg', 'service_86172.mp4', 1755963880, 1755963880, 4, NULL, 1),
(13, 'الإنتفاع بالإشتراك المدرسي', 'الانتفاع بالاشتراك المدرسي \r\nيعني حصول الطالب على بطاقة اشتراك مخفّضة أو مجانية تُستخدم في وسائل النقل العامة (مثل الحافلات، القطارات، المترو)، وذلك لتسهيل تنقله من المنزل إلى المدرسة والعكس، بتكلفة مناسبة أو رمزية، وتحت إشراف الجهة المختصة (مثل وزارة النقل أو التعليم)', 'service_19905.jpeg', 'service_19905.mp4', 1755963924, 1755963924, 4, NULL, 1),
(14, 'الإنتفاع بمشروع لذوي الإعاقة', 'الانتفاع بمشروع لذوي الإعاقة \r\nيعني حصول الشخص من ذوي الإعاقة على فرصة للمشاركة أو الاستفادة من مشروع اقتصادي أو اجتماعي أو تدريبي، مقدم من الدولة أو منظمات المجتمع المدني، بهدف تمكينه اقتصاديًا واجتماعيًا، وتحقيق الاستقلال والاندماج في المجتمع.', 'service_95663.jpeg', 'service_95663.mp4', 1755963973, 1755963973, 4, NULL, 1),
(15, 'الإنتفاع بالمساعدات المدرسية', 'الانتفاع بالمساعدات المدرسية هو حصول التلميذ في مرحلة التعليم الأساسي أو الثانوي على دعم مادي أو عيني يساعده على مواصلة دراسته، ويكون عادة مخصصًا للتلاميذ من أسر محدودة الدخل أو في وضعية اجتماعية هشة.\r\n???? أنواع المساعدات المدرسية:\r\nمنح مالية سنوية أو فصلية.\r\nمساعدة في شراء المستلزمات المدرسية (محفظة، أدوات، كتب).\r\nإعفاء من المصاريف المدرسية.\r\nمساعدة في النقل المدرسي أو الوجبات.', 'service_81914.jpeg', 'service_81914.mp4', 1755964032, 1755964032, 4, NULL, 1),
(16, 'الإنتفاع بالمساعدات الجامعية', 'الانتفاع بالمساعدات الجامعية \r\nيعني حصول الطالب في مرحلة التعليم العالي (الجامعة أو المعاهد العليا) على دعم مالي أو مادي يُقدَّم من طرف الدولة أو المؤسسة التعليمية أو جهات مانحة، بهدف مساعدته على تغطية تكاليف دراسته أو معيشته الجامعية.\r\n???? أنواع المساعدات الجامعية:\r\nمنح مالية مباشرة (شهرية أو سنوية).\r\nإعفاء من المصاريف الجامعية أو تخفيضها.\r\nمساعدات في الإقامة الجامعية (السكن الجامعي).\r\nدعم في التغذية أو النقل.\r\nمنح للكتب أو الحواسيب.', 'service_72892.jpeg', 'service_72892.mp4', 1755964072, 1755964072, 4, NULL, 1);

-- --------------------------------------------------------

--
-- Structure de la table `term`
--

CREATE TABLE `term` (
  `id` int(11) NOT NULL,
  `label` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `images_directory` varchar(255) DEFAULT NULL,
  `created_at` int(11) DEFAULT NULL,
  `updated_at` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `updated_by` int(11) DEFAULT NULL,
  `status` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `Adress` varchar(255) DEFAULT NULL,
  `education_level` varchar(255) DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `auth_key` varchar(255) DEFAULT NULL,
  `access_token` varchar(255) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `created_at` int(11) DEFAULT NULL,
  `updated_at` int(11) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user`
--

INSERT INTO `user` (`id`, `username`, `email`, `password`, `first_name`, `last_name`, `date_of_birth`, `country`, `city`, `Adress`, `education_level`, `photo`, `auth_key`, `access_token`, `role`, `bio`, `created_at`, `updated_at`, `phone`) VALUES
(3, 'admin', 'admin@example.com', 'admin', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'admin', NULL, NULL, NULL, NULL),
(4, 'ilyess', 'ilyessamara@gmail.com', '$2y$13$91YaI0BoKk0JSQ4mbHWvKu9bxxd5Ys8/NzjSr.aT9NnfFj/YsQdkq', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Rsm5iBcER59LgRxCg7ah_NKtCdp81rk6', 'SuoTgt5sQE-pODfxtCj8u-piFtpCjRft', 'admin', NULL, 1755904717, 1755904717, NULL);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `service`
--
ALTER TABLE `service`
  ADD PRIMARY KEY (`id`),
  ADD KEY `created_by` (`created_by`),
  ADD KEY `updated_by` (`updated_by`);

--
-- Index pour la table `term`
--
ALTER TABLE `term`
  ADD PRIMARY KEY (`id`),
  ADD KEY `created_by` (`created_by`),
  ADD KEY `updated_by` (`updated_by`);

--
-- Index pour la table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `service`
--
ALTER TABLE `service`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT pour la table `term`
--
ALTER TABLE `term`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `service`
--
ALTER TABLE `service`
  ADD CONSTRAINT `service_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `user` (`id`),
  ADD CONSTRAINT `service_ibfk_2` FOREIGN KEY (`updated_by`) REFERENCES `user` (`id`);

--
-- Contraintes pour la table `term`
--
ALTER TABLE `term`
  ADD CONSTRAINT `term_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `user` (`id`),
  ADD CONSTRAINT `term_ibfk_2` FOREIGN KEY (`updated_by`) REFERENCES `user` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
